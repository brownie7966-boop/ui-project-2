import "./section3.css";

const Section3 = () => {
  return (
    <div className="footerSec">
      <div className="footerText">
        <h2>Advanced Medical Process</h2>

        <p>
          We provide modern medical services with experienced doctors,
          advanced equipment and patient-centered care to ensure the best
          treatment experience.
        </p>

        <div className="features">
          <span>✔ Online Consultation</span>
          <span>✔ Experienced Specialists</span>
          <span>✔ Modern Equipment</span>
          <span>✔ 24/7 Emergency Support</span>
        </div>

        <div className="footerBtns">
          <button className="primaryBtn">Book Appointment</button>
          <button className="secondaryBtn">Learn More</button>
        </div>
      </div>

      <img
        src="https://images.unsplash.com/photo-1584515933487-779824d29309"
        alt="patient care"
      />
    </div>
  );
};

export default Section3;
