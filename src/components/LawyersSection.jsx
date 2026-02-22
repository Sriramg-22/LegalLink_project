import { useState } from "react";
import lawyers from "../data/lawyers.js";
import LawyerCard from "./LawyerCard";

const LawyersSection = () => {
  const [visible, setVisible] = useState(6);

  return (
    <section className="py-5 text-center">
      <h2>
        Find <span className="text-primary">Trusted Lawyers</span>
      </h2>

      <div className="container mt-4">
        <div className="row">
          {lawyers.slice(0, visible).map((lawyer,index) => (
            <LawyerCard key={index} lawyer={lawyer} />
          ))}
        </div>

        {visible < lawyers.length && (
          <button
            className="btn btn-outline-primary mt-4"
            onClick={() => setVisible(visible + 3)}
          >
            Explore More Lawyers
          </button>
        )}
      </div>
    </section>
  );
};

export default LawyersSection;