import React, { useState } from 'react';
import AdoptForm from '../AdoptForm/AdoptForm';
import { formatDistanceToNow } from 'date-fns';

const PetsViewer = (props) => {
  const [showPopup, setShowPopup] = useState(false);

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  const formatTimeAgo = (updatedAt) => {
    const date = new Date(updatedAt);
    return formatDistanceToNow(date, { addSuffix: true });
  };

  // Inline SVG placeholder to avoid broken images when remote fetch fails
  const placeholderSvg =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='400' viewBox='0 0 600 400' fill='none'>
        <rect width='600' height='400' rx='24' fill='%23f4f4f4'/>
        <circle cx='190' cy='180' r='70' fill='%23ffd38d'/>
        <circle cx='260' cy='210' r='80' fill='%23ffb347'/>
        <circle cx='360' cy='180' r='70' fill='%23ffd38d'/>
        <rect x='180' y='240' width='220' height='60' rx='30' fill='%23ff9317'/>
        <text x='290' y='280' text-anchor='middle' font-family='Arial' font-size='28' fill='white'>PawFinds</text>
      </svg>`
    );

  const imageSrc = props.pet.filename
    ? `${process.env.REACT_APP_API_URL}/images/${props.pet.filename}`
    : props.pet.imageUrl || "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80";

  return (
    <div className='pet-view-card'>
      <div className='pet-card-pic'>
        <img
          src={imageSrc}
          alt={props.pet.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = placeholderSvg;
          }}
        />
      </div>
      <div className='pet-card-details'>
        <h2>{props.pet.name}</h2>
        <p><b>Type:</b> {props.pet.type}</p>
        <p><b>Age:</b> {props.pet.age || 'N/A'}</p>
        <p><b>Location:</b> {props.pet.area}</p>
        {props.pet.amount && (
          <p><b>Adoption support:</b> ₹{props.pet.amount}</p>
        )}
        <p>{formatTimeAgo(props.pet.updatedAt)}</p>
      </div>
      <div className='show-interest-btn'>
        <button onClick={togglePopup}>Show Interest <i className="fa fa-paw"></i></button>
      </div>
      {showPopup && (
        <div className='popup'>
          <div className='popup-content'>
            <AdoptForm closeForm={togglePopup} pet={props.pet} />
          </div>
          <button onClick={togglePopup} className='close-btn'>
            Close <i className="fa fa-times"></i>
          </button>
        </div>
      )}
    </div>
  );
};

export default PetsViewer;

