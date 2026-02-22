import { ArrowUp } from "lucide-react";

const ScrollToTop = () => {
  return (
    <button
      className="btn btn-primary scroll-btn"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ArrowUp />
    </button>
  );
};

export default ScrollToTop;