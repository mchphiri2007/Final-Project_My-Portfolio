function Projects() {
  const projects = [
    {
      name: "Portfolio Website",
      tech: "React, CSS, JavaScript",
      description: "A futuristic portfolio website to showcase skills and projects, fully responsive and modern.",
    },
    {
      name: "School Enrollment System",
      tech: "PHP, MySQL, HTML, CSS",
      description: "A full-featured school enrollment web app with admin and student modules.",
    },
    {
      name: "POS System",
      tech: "Python, Tkinter, MySQL",
      description: "A point-of-sale desktop application with inventory management and receipts.",
    },
    {
      name: "Todo Web App",
      tech: "React, Bootstrap",
      description: "A sleek, responsive to-do list application using React and Bootstrap components.",
    },
    {
      name: "Java Banking App",
      tech: "Java, OOP",
      description: "A console-based banking system demonstrating object-oriented programming concepts.",
    },
    {
      name: "HTML/CSS Landing Page",
      tech: "HTML, CSS, JS",
      description: "A modern landing page for a product or service with smooth animations and responsive design.",
    },
    {
      name: "Weather App",
      tech: "React, API, CSS",
      description: "A real-time weather application using OpenWeather API with interactive UI.",
    }
  ];

  return (
    <section style={{ backgroundImage: "url('/projects-bg.png')" }}>
      <h2>Projects</h2>
      <div className="card-container">
        {projects.map((proj, i) => (
          <div className="card" key={i}>
            <h3>{proj.name}</h3>
            <p><strong>Tech Stack:</strong> {proj.tech}</p>
            <p>{proj.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
