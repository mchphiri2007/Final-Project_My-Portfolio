function Skills() {
  const skills = ["React & React Router", "JavaScript (ES6+)", "HTML & CSS", "Node.js & Express", "Git & GitHub"];
  return (
    <section style={{ backgroundImage: "url('/skills-bg.png')" }}>
      <h2>Skills</h2>
      <div className="card-container">
        {skills.map(skill => (
          <div className="card" key={skill}>{skill}</div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
