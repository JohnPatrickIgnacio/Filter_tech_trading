import "./../styles/home.css";
import AboutUs from "./aboutus";
import Projects from "./projects";
import Shop from "./shop";
import Services from "./services";
import Contact from "./contactus";

export default function Home() {
  return (
    <main>

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-container">

          {/* Left Side */}

          <div className="hero-content">

            <h1>
              <span className="red">Experience</span>{" "}
              <span className="blue">Quality</span>
              <br />
              <span className="blue">Service</span>{" "}
              <span className="red">and</span>{" "}
              <span className="blue">Quality Machine</span>
            </h1>

            <p className="hero-subtitle">
              Clean water starts here.
            </p>

            <button className="hero-btn">
              Learn More
            </button>

          </div>

          {/* Right Side */}

          <div className="hero-image">
            <img
              src="/image/RO_machine.png"
              alt="Filter Tech Trading"
            />
          </div>

        </div>

      </section>

        {/* ================= ABOUT ================= */}
                             <AboutUs />
        {/* ================= PROJECTS ================= */}
                             <Projects />
        {/* ================= Shop ================= */}
                             <Shop />
        {/* ================= Services ================= */}
                             <Services />
        {/* ================= Contact Us========== */}
                             <Contact />

    </main>
  );
}