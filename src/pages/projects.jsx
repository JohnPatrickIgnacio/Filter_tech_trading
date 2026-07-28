import "./../styles/projects.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Projects() {
  return (
    <section className="projects">

      <h2>Projects</h2>

      <div className="projects-slider">

        <button className="arrow left">
          <ChevronLeft size={55} />
        </button>

        {/* Left Preview */}
        <div className="project-side">
          <img src="/icon/logo.png" alt="Filter Tech Trading" />
        </div>

        {/* Active Project */}
        <div className="project-main">

          <img src="/icon/logo.png" alt="Filter Tech Trading" />

          <div className="overlay">

            <h3>Pasig Megadialysis</h3>

            <p>
              Reverse Osmosis System
              <br />
              12,000 GPD Dual Pass
              <br />
              Plumbing Layout
            </p>

          </div>

        </div>

        {/* Right Preview */}
        <div className="project-side">
          <img src="/icon/logo.png" alt="Filter Tech Trading" />
        </div>

        <button className="arrow right">
          <ChevronRight size={55} />
        </button>

      </div>

      <button className="view-btn">
        View More
      </button>

    </section>
  );
}