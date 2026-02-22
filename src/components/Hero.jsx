const Hero = () => {
  return (
    <section className="hero-section">

      {/* Overlay */}
      <div className="overlay"></div>

      {/* Content */}
      <div className="hero-content container text-center">

        <div className="badge-ai">
          ✨ AI-Powered Legal Solutions
        </div>

        <h1 className="hero-title">
          AI-Powered Legal Assistance <span>for India</span>
        </h1>

        <p className="hero-sub">
          Ask legal questions, analyze FIRs, and connect with trusted lawyers instantly.
        </p>

        <div className="hero-buttons">
          <button className="btn btn-primary me-3">
            Explore Services →
          </button>

          <button className="btn btn-outline-light">
            ✨ Talk to AI
          </button>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          <div>
            <h3>50K+</h3>
            <p>Cases Resolved</p>
          </div>
          <div>
            <h3>500+</h3>
            <p>Expert Lawyers</p>
          </div>
          <div>
            <h3>98%</h3>
            <p>Success Rate</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;