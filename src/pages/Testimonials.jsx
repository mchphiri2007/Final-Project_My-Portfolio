function Testimonials() {
  const testimonials = [
    `"Michael delivered a futuristic React project on time!" – Client A`,
    `"Extremely professional and visionary developer." – Client B`
  ];
  return (
    <section style={{ backgroundImage: "url('/testimonials-bg.png')" }}>
      <h2>Testimonials</h2>
      <div className="card-container">
        {testimonials.map((t, i) => (
          <div className="card" key={i}>{t}</div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
