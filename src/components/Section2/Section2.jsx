import "./section2.css";

const services = [
  {
    title: "General Checkup",
    desc: "Routine health checkups for better prevention.",
    img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118",
  },
  {
    title: "Dental Care",
    desc: "Professional dental treatment and hygiene care.",
    img: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99",
  },
  {
    title: "Cardiology",
    desc: "Advanced heart monitoring and treatments.",
    img: "https://images.unsplash.com/photo-1551190822-a9333d879b1f",
  },
  {
    title: "Laboratory",
    desc: "Accurate lab tests with quick results.",
    img: "https://images.unsplash.com/photo-1582719508461-905c673771fd",
  },
  {
    title: "Pediatrics",
    desc: "Special medical care for children.",
    img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b",
  },
  {
    title: "Emergency Care",
    desc: "24/7 emergency medical assistance.",
    img: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa",
  },
];

const Section2 = () => {
  return (
    <div className="grid">
      {services.map((item, index) => (
        <div className="card" key={index}>
          <img src={item.img} alt={item.title} />
          <h4>{item.title}</h4>
          <p>{item.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default Section2;
