import { Star, CheckCircle } from "lucide-react";

const Testimonials = () => {
  const data = [
    {
      name: "Ramesh Gupta",
      role: "Business Owner",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
      text: "LegalAI helped me resolve a complex corporate dispute efficiently. The AI assistance was incredible."
    },
    {
      name: "Sunita Rao",
      role: "IT Professional",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5,
      text: "The FIR analysis feature saved me so much time. I got instant clarity and found the right lawyer."
    },
    {
      name: "Amit Khanna",
      role: "Property Developer",
      image: "https://randomuser.me/api/portraits/men/46.jpg",
      rating: 5,
      text: "Outstanding platform! The AI answered my property law questions instantly."
    },
    {
      name: "Deepa Menon",
      role: "Startup Founder",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 5,
      text: "LegalAI is a game-changer. Quick answers, verified lawyers, and affordable solutions."
    },
  ];

  return (
    <section className="py-5 bg-light">
      <div className="container text-center">

        <h2 className="fw-bold">
          What Our <span className="text-primary">Clients Say</span>
        </h2>

        <p className="text-muted mb-5">
          Real stories from real people who trusted LegalAI
        </p>

        <div className="row">
          {data.map((item, i) => (
            <div className="col-md-3 mb-4" key={i}>
              <div className="testimonial-card p-4 text-start">

                {/* HEADER */}
                <div className="d-flex align-items-center mb-3">
                  <img
                    src={item.image}
                    alt=""
                    className="rounded-circle me-3"
                    width="50"
                    height="50"
                  />

                  <div>
                    <h6 className="mb-0">{item.name}</h6>
                    <small className="text-muted">{item.role}</small>
                  </div>

                  <CheckCircle
                    size={18}
                    className="ms-auto text-primary"
                  />
                </div>

                {/* RATING */}
                <div className="mb-2">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="#facc15" color="#facc15" />
                  ))}
                </div>

                {/* TEXT */}
                <p className="text-muted small">
                  "{item.text}"
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;