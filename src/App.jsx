import React from "react";

function App() {
  const skills = ["React", "JavaScript", "HTML", "CSS", "Vite", "GitHub"];
  const projects = [
    {
      title: "Portfolio Website",
      description: "A personal portfolio website built with React and Vite.",
      link: "https://github.com/yourusername/my-portfolio",
    },
    {
      title: "E-Commerce Website",
      description: "An ecommerce website made during my 1st Year.",
      link: "https://github.com/Jabszz/Ken",
    },
  ];

  // Common style helpers
  const sectionStyle = {
    padding: "80px 20px",
    maxWidth: "1000px",
    margin: "0 auto",
  };

  const cardStyle = {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "25px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "transform 0.3s, box-shadow 0.3s",
  };

  const hoverCardStyle = {
    transform: "translateY(-5px)",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f5f5f5" }}>
      {/* Header */}
      <header style={{ backgroundColor: "#222", color: "#fff", padding: "30px 0", textAlign: "center", position: "sticky", top: 0, zIndex: 1000 }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>Kenneth Lapiz</h1>
        <nav>
          {["Home", "Skills", "Projects", "Contact"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              style={{
                margin: "0 20px",
                color: "#fff",
                fontWeight: "500",
                fontSize: "1rem",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#ffdd57")}
              onMouseLeave={(e) => (e.target.style.color = "#fff")}
            >
              {link}
            </a>
          ))}
        </nav>
      </header>

      {/* Home */}
      <section id="home" style={{ ...sectionStyle, textAlign: "center" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>Welcome to my Portfolio</h2>
        <p style={{ fontSize: "1.2rem", lineHeight: "1.8" }}>
          Hello! I'm Kenneth Lapiz, 3CS-C of University of Cabuyao. An aspiring full-stack developer.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" style={{ ...sectionStyle, textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "40px" }}>My Skills</h2>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "20px" }}>
          {skills.map((skill, i) => (
            <div
              key={i}
              style={{
                ...cardStyle,
                padding: "20px 35px",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => Object.assign(e.target.style, hoverCardStyle)}
              onMouseLeave={(e) => Object.assign(e.target.style, { transform: "translateY(0)", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" })}
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" style={sectionStyle}>
        <h2 style={{ textAlign: "center", fontSize: "2rem", marginBottom: "40px" }}>My Projects</h2>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "25px" }}>
          {projects.map((project, i) => (
            <div
              key={i}
              style={{ ...cardStyle, width: "300px" }}
              onMouseEnter={(e) => Object.assign(e.target.style, hoverCardStyle)}
              onMouseLeave={(e) => Object.assign(e.target.style, { transform: "translateY(0)", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" })}
            >
              <h3 style={{ marginTop: 0 }}>{project.title}</h3>
              <p style={{ lineHeight: "1.6" }}>{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "15px",
                  padding: "10px 15px",
                  borderRadius: "8px",
                  backgroundColor: "#1a73e8",
                  color: "#fff",
                  fontWeight: "500",
                  textAlign: "center",
                  transition: "background-color 0.3s",
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = "#1558b0")}
                onMouseLeave={(e) => (e.target.style.backgroundColor = "#1a73e8")}
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ ...sectionStyle, textAlign: "center" }}>
        <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Contact Me</h2>
        <p style={{ fontSize: "1.1rem", margin: "8px 0" }}>Email: lapizkenneth5@gmail.com</p>
        <p style={{ fontSize: "1.1rem", margin: "8px 0" }}>
          LinkedIn:{" "}
          <a href="https://www.linkedin.com/in/kenneth-lapiz-79b1a9337/" target="_blank" rel="noopener noreferrer">
            My Profile
          </a>
        </p>
        <p style={{ fontSize: "1.1rem", margin: "8px 0" }}>
          GitHub:{" "}
          <a href="https://github.com/Jabszz" target="_blank" rel="noopener noreferrer">
            My GitHub
          </a>
        </p>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: "#222", color: "#fff", textAlign: "center", padding: "25px 0", marginTop: "50px" }}>
        &copy; {new Date().getFullYear()} Kenneth Lapiz. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
