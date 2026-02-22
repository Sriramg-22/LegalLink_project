import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">

        <div className="row">

          {/* LEFT */}
          <div className="col-md-4 mb-4">
            <h4 className="fw-bold">LegalAI</h4>
            <p>
              Your trusted AI-powered legal assistant for India. Get instant legal guidance,
              connect with expert lawyers, and resolve your legal matters efficiently.
            </p>

            {/* SOCIAL ICONS */}
            <div className="mt-3 d-flex gap-3">
              <i className="bi bi-facebook"></i>
              <i className="bi bi-twitter"></i>
              <i className="bi bi-linkedin"></i>
              <i className="bi bi-instagram"></i>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">Quick Links</h6>
            <ul>
              <li>Home</li>
              <li>Practice Areas</li>
              <li>Find Lawyers</li>
              <li>Contact Us</li>
            </ul>
          </div>

          {/* LEGAL */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Legal</h6>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Cookie Policy</li>
              <li>Disclaimer</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Contact Us</h6>

            <p className="d-flex align-items-center gap-2">
              <Mail size={16} /> support@legalai.in
            </p>

            <p className="d-flex align-items-center gap-2">
              <Phone size={16} /> +91 98765 43210
            </p>

            <p className="d-flex align-items-center gap-2">
              <MapPin size={16} /> 123 Legal Tower, New Delhi - 110001
            </p>
          </div>

        </div>

        <hr />

        <div className="d-flex justify-content-between flex-wrap text-center">
          <p>© 2026 LegalAI. All rights reserved.</p>
          <p>Made with ❤️ for the Indian Legal System</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;