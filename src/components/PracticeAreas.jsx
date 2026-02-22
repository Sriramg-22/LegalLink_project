// src/components/PracticeAreas.jsx

import { Briefcase, Users, Shield, Home, Globe, MapPin } from "lucide-react";

const areas = [
  { title: "Corporate Law", icon: <Briefcase size={28} /> },
  { title: "Family Law", icon: <Users size={28} /> },
  { title: "Criminal Law", icon: <Shield size={28} /> },
  { title: "Real Estate Law", icon: <Home size={28} /> },
  { title: "Cyber Law", icon: <Globe size={28} /> },
  { title: "Property Law", icon: <MapPin size={28} /> },
];

const PracticeAreas = () => {
  return (
    <section className="py-5 practice-section">
      <div className="container text-center">

        <h2 className="fw-bold mb-2">
          Our <span className="text-primary">Practice Areas</span>
        </h2>

        <p className="text-muted mb-5">
          Comprehensive legal services across multiple domains to meet all your legal needs
        </p>

        <div className="row">
          {areas.map((area, i) => (
            <div className="col-md-4 mb-4" key={i}>
              <div className="practice-card">

                <div className="icon-box">
                  {area.icon}
                </div>

                <h5 className="fw-bold mt-3">{area.title}</h5>

                <p className="text-muted small">
                  Expert legal services tailored for your needs.
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PracticeAreas;