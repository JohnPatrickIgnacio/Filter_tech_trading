import "./../styles/aboutus.css";

export default function AboutUs() {
  return (
    <section className="about">
      <div className="about-container">
        <h2>
          <span className="blue">About</span>{" "}
          <span className="red">Us</span>
        </h2>

        {/* History */}
        <div className="about-card history-card">
          <h3>Our History</h3>

          <p>
            <span>Filter Tech Trading</span> is a general merchandising
            company based in Bulacan, Philippines, established in July 2018.
            Our goal is to provide our customers with the best business
            experience through high-quality products and reliable services.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="mission-vision">
          <div className="about-card">
            <h3 className="red-title">Our Mission</h3>

            <p>
              To be a trusted leader in delivering clean, safe,
              and innovative water solutions.
            </p>
          </div>

          <div className="about-card">
            <h3>Our Vision</h3>

            <p>
              To provide high-quality water treatment systems
              that ensure safe and reliable water for everyone.
            </p>
          </div>
        </div>

        <button className="about-btn">
          Read More
        </button>
      </div>
    </section>
  );
}