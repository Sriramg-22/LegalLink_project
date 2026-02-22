import { useState } from "react";
import { Mail, User, MessageSquare, Phone } from "lucide-react";

const ContactForm = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    msg: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!");
  };

  return (
    <section className="contact-section py-5">
      <div className="container">

        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-muted">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        {/* FORM */}
        <div className="contact-card">
          <form onSubmit={handleSubmit}>

            {/* NAME */}
            <div className="input-group-custom">
              <User className="input-icon" size={18} />
              <input
                type="text"
                placeholder="Enter your full name"
                onChange={(e) =>
                  setData({ ...data, name: e.target.value })
                }
              />
            </div>

            {/* EMAIL */}
            <div className="input-group-custom">
              <Mail className="input-icon" size={18} />
              <input
                type="email"
                placeholder="your.email@example.com"
                onChange={(e) =>
                  setData({ ...data, email: e.target.value })
                }
              />
            </div>

            {/* MESSAGE */}
            <div className="input-group-custom textarea">
              <MessageSquare className="input-icon" size={18} />
              <textarea
                rows="4"
                placeholder="Tell us about your legal query..."
                onChange={(e) =>
                  setData({ ...data, msg: e.target.value })
                }
              ></textarea>
            </div>

            {/* BUTTON */}
            <button className="contact-btn">
              ✈ Send Message
            </button>

          </form>
        </div>

        {/* CONTACT INFO */}
        <div className="row mt-5 text-center">
          <div className="col-md-4 mb-4">
            <div className="info-card">
              <Mail size={24} />
              <h6>Email</h6>
              <p>support@legalai.in</p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="info-card">
              <Phone size={24} />
              <h6>Phone</h6>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="info-card">
              <MessageSquare size={24} />
              <h6>Response Time</h6>
              <p>Within 24 hours</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactForm;