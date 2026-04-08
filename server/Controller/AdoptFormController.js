
const AdoptForm = require('../Model/AdoptFormModel')
const Pet = require('../Model/PetModel')
const express = require('express')
const { sendBrandedMail } = require('../utils/mailer')

const saveForm = async (req, res) => {
    try {
        const { email, livingSituation, phoneNo, previousExperience, familyComposition, petId } = req.body
        const form = await AdoptForm.create({ email, livingSituation, phoneNo, previousExperience, familyComposition, petId })

        // Send confirmation to adopter
        try {
            const pet = petId ? await Pet.findById(petId).lean() : null;
            const petName = pet?.name || 'your selected pet';

            await sendBrandedMail({
                to: email,
                subject: 'We received your adoption request - PawFinds',
                text: `Hi there,\n\nThank you for your interest in adopting ${petName}.\n\nWhat happens next:\n- Our team reviews applications within 24–48 hours.\n- Keep your phone and email handy for a quick follow-up.\n- If approved, we'll schedule a meet-and-greet (in person or video).\n- Please keep a photo ID and address proof ready for verification.\n- Bring any questions about the pet's routine, diet, and medical history.\n\nIf you have questions, just reply to this email.\n\nLove,\nPawFinds Support`,
                html: `<div style="font-family: Arial, sans-serif; color: #0f172a;">
                    <p>Hi there,</p>
                    <p>Thank you for your interest in adopting ${petName}.</p>
                    <p>What happens next:</p>
                    <ul style="padding-left:18px; margin-top:8px; margin-bottom:12px;">
                      <li>We review applications within 24–48 hours.</li>
                      <li>Keep your phone and email handy for a quick follow-up.</li>
                      <li>If approved, we'll schedule a meet-and-greet (in person or video).</li>
                      <li>Please have a photo ID and address proof ready for verification.</li>
                      <li>Jot down any questions about routine, diet, or medical history.</li>
                    </ul>
                    <p>If you have questions, just reply to this email.</p>
                    <img src="cid:pawfindsBanner" alt="PawFinds" style="width:100%; max-width:480px; height:auto; margin-top:12px; border-radius: 12px; display:block;" />
                    <p style="margin-top: 16px;">Love,<br/>PawFinds Support</p>
                </div>`
            });
        } catch (mailErr) {
            console.error('Error sending adoption confirmation email:', mailErr);
            // continue without failing the request
        }

        res.status(200).json(form)
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

const getAdoptForms = async (req, res) => {
    try {
        const forms = await AdoptForm.find().sort({ createdAt: -1 });
        res.status(200).json(forms)
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

const deleteForm = async (req, res) => {
    try {
        const { id } = req.params
        const form = await AdoptForm.findByIdAndDelete(id)
        if (!form) {
            return res.status(404).json({ message: 'Form not found' })
        }
        res.status(200).json({ message: 'Form deleted successfully' })
    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

const deleteAllRequests = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ error: 'petId is required' });
        }
        const result = await AdoptForm.deleteMany({ petId: id });
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'Forms not found' });
        }
        res.status(200).json({ message: 'Forms deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    saveForm,
    getAdoptForms,
    deleteForm,
    deleteAllRequests
}
