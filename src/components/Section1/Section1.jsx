import Navbar from "./Navbar";
import "./section1.css";

const Section1 = () => {
  return (
    <>
      <Navbar />

      <div className="hero">
        <div className="heroText">
          <h1>Your Health, Our Priority</h1>

          <p>
            Professional doctors, online consultation and modern
            medical services available anytime.
          </p>

          <div className="heroInfo">
            <div>
              <h3>24/7</h3>
              <p>Support</p>
            </div>

            <div>
              <h3>100+</h3>
              <p>Doctors</p>
            </div>

            <div>
              <h3>50k+</h3>
              <p>Patients</p>
            </div>
          </div>

          <button>Book Appointment</button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1582750433449-648ed127bb54"
          alt="doctor"
        />
      </div>
    </>
  );
};

export default Section1;
