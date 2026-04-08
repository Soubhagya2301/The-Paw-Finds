const Pet = require('../Model/PetModel');
const fs = require('fs');
const path = require('path');
const { sendBrandedMail } = require('../utils/mailer');

const postPetRequest = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Pet photo is required' });
    }

    const { name, age, area, justification, email, phone, type } = req.body;
    const { filename } = req.file;
    const imageUrl = `/images/${filename}`;

    const pet = await Pet.create({
      name,
      age,
      area,
      justification,
      email,
      phone,
      type,
      filename,
      imageUrl,
      status: 'Pending'
    });

    const mailOptions = {
      to: email,
      subject: 'Pet Submission Received - PawFinds',
      text: `Dear ${name},\n\nThank you for submitting your pet to PawFinds for adoption.\n\nWe have received your request, and our admin team is currently reviewing it. Once approved, your pet will be listed on our platform, making it available for adoption by our community of pet lovers.\n\nWe appreciate your patience and will notify you once your pet's listing is live.\n\nIf you have any questions or need assistance, feel free to contact us.\n\nBest regards,\nThe PawFinds Team`,
      html: `<div style="font-family: Arial, sans-serif; color: #0f172a;">
          <p>Dear ${name},</p>
          <p>Thank you for submitting your pet to PawFinds for adoption.</p>
          <p>We have received your request, and our admin team is reviewing it. Once approved, your pet will be listed for our community of pet lovers.</p>
          <p>We appreciate your patience and will notify you once your pet's listing is live.</p>
          <p>If you have any questions or need assistance, feel free to contact us.</p>
          <img src="cid:pawfindsBanner" alt="PawFinds" style="width:100%; max-width:480px; height:auto; margin-top:12px; border-radius: 12px; display:block;" />
          <p style="margin-top: 16px;">Best regards,<br/>The PawFinds Team</p>
        </div>`
    };
  
    try {
      await sendBrandedMail(mailOptions);
    } catch (error) {
      console.error('Error sending submission email:', error);
    }
  
    res.status(200).json(pet);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const approveRequest = async (req, res) => {
  try {
    const id = req.params.id;
    const { name, email, phone, status } = req.body;

    if (!id) {
      return res.status(400).json({ error: 'Pet id is required' });
    }

    // Normalize status to title-case Approved/Adopted; default Approved
    const normalizedStatus = (status || 'Approved').trim();
    const update = { status: normalizedStatus };
    // Only overwrite contact info if provided (keeps original owner info otherwise).
    if (email) update.email = email;
    if (phone) update.phone = phone;

    const pet = await Pet.findByIdAndUpdate(id, update, { new: true });

    if (!pet) {
      return res.status(404).json({ error: 'Pet not found' });
    }

    const mailOptions = {
      to: pet.email,
      subject: `Your pet "${pet.name}" is live on PawFinds!`,
      text: `Dear ${pet.name} Owner,

Great news! Your pet has been approved and is now live on the PawFinds platform.

Next steps:
- Share your pet's listing to boost visibility.
- Keep your phone/email handy for adopter questions.
- Have vaccination/medical records ready if requested.
- Tell us if your pet’s availability changes.

You can view the listing any time by logging into your account.

If you have any questions or need further assistance, reply to this email.

Best regards,
The PawFinds Team`,
      html: `<div style="font-family: Arial, sans-serif; color: #0f172a;">
          <p>Dear ${pet.name} Owner,</p>
          <p>Great news! Your pet has been approved and is now live on the PawFinds platform.</p>
          <p><strong>Next steps:</strong></p>
          <ul style="padding-left:18px; margin-top:8px; margin-bottom:12px;">
            <li>Share your pet's listing to boost visibility.</li>
            <li>Keep your phone/email handy for adopter questions.</li>
            <li>Have vaccination/medical records ready if requested.</li>
            <li>Tell us if your pet’s availability changes.</li>
          </ul>
          <p>You can view the listing any time by logging into your account.</p>
          <p>If you have any questions or need further assistance, reply to this email.</p>
          <img src="cid:pawfindsBanner" alt="PawFinds" style="width:100%; max-width:480px; height:auto; margin-top:12px; border-radius: 12px; display:block;" />
          <p style="margin-top: 16px;">Best regards,<br/>The PawFinds Team</p>
        </div>`
    };
  
    try {
      await sendBrandedMail(mailOptions);
    } catch (error) {
      console.error('Error sending approval email:', error);
    }
  

    res.status(200).json(pet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const calculateAgeFromDob = (dob) => {
  if (!dob) return null;
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return null;
  const diffMs = Date.now() - birth.getTime();
  const diffYears = diffMs / (1000 * 60 * 60 * 24 * 365.25);
  if (diffYears < 1) {
    const months = Math.floor(diffYears * 12);
    return `${months || 1} month${months === 1 ? '' : 's'}`;
  }
  return `${Math.floor(diffYears)} year${Math.floor(diffYears) === 1 ? '' : 's'}`;
};

const allPets = async (reqStatus, req, res) => {
  try {
    let query = {};
    if (reqStatus) {
      const normalized = String(reqStatus || '').trim();
      // Match case-insensitively and ignore surrounding whitespace in stored status.
      const statusRegex = new RegExp(`^\\s*${normalized}\\s*$`, 'i');
      query.status = statusRegex;
    }

    const rawData = await Pet.find(query).sort({ updatedAt: -1 });

    const data = rawData.map((pet) => {
      const obj = pet.toObject();
      obj.age = obj.age || calculateAgeFromDob(obj.dob) || '';
      return obj;
    });

    console.log("pet data", data.length);
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const id = req.params.id;
    const pet = await Pet.findByIdAndDelete(id);
    if (!pet) {
      return res.status(404).json({ error: 'Pet not found' });
    }

    if (pet.filename) {
      const filePath = path.join(__dirname, '../images', pet.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    const mailOptions = {
      to: pet.email,
      subject: 'Pet Submission Removed - PawFinds',
      text: `Dear ${pet.name},\n\nWe wanted to inform you that your pet submission has been removed from the PawFinds platform by our admin team.\n\nIf you have any questions or would like to understand more about this decision, please feel free to reach out to us.\n\nWe appreciate your understanding.\n\nBest regards,\nThe PawFinds Team`,
      html: `<div style="font-family: Arial, sans-serif; color: #0f172a;">
          <p>Dear ${pet.name},</p>
          <p>Your pet submission has been removed from the PawFinds platform by our admin team.</p>
          <p>If you have any questions or would like to understand more about this decision, please feel free to reach out to us.</p>
          <p>We appreciate your understanding.</p>
          <img src="cid:pawfindsBanner" alt="PawFinds" style="width:100%; max-width:480px; height:auto; margin-top:12px; border-radius: 12px; display:block;" />
          <p style="margin-top: 16px;">Best regards,<br/>The PawFinds Team</p>
        </div>`
    };
  
    try {
      await sendBrandedMail(mailOptions);
    } catch (error) {
      console.error('Error sending removal email:', error);
    }
  

    res.status(200).json({ message: 'Pet deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  postPetRequest,
  approveRequest,
  deletePost,
  allPets
};
