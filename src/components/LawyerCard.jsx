// src/components/LawyerCard.jsx

import { MapPin, Briefcase, Star } from "lucide-react";

const LawyerCard = ({ lawyer }) => {
  return (
    <div className="col-md-4 mb-4">
      <div className="lawyer-card">

        {/* IMAGE */}
        <div className="lawyer-img">
          <img src={lawyer.image} alt={lawyer.name} />

          {/* RATING */}
          <div className="rating">
            <Star size={14} /> {lawyer.rating}
          </div>
        </div>

        {/* CONTENT */}
        <div className="lawyer-body">
          <h5>{lawyer.name}</h5>
          <p className="specialization">{lawyer.specialization}</p>

          {/* DETAILS */}
          <div className="lawyer-info">
            <p>
              <Briefcase size={14} /> {lawyer.experience} years experience
            </p>
            <p>
              <MapPin size={14} /> {lawyer.location}
            </p>
          </div>

          <button className="btn btn-primary w-100 mt-2">
            View Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default LawyerCard;