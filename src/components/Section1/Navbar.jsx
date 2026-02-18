import "./section1.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <h2 className="logo">MediCare</h2>

      <div className="navLinks">
        <a href="#">Home</a>
        <a href="#">Services</a>
        <a href="#">Doctors</a>
        <a href="#">Contact</a>
      </div>

      <button className="navBtn">Appointment</button>
    </div>
  );
};

export default Navbar;


