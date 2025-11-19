import React from "react";

 function Skills() {

  const skills = [
    { name: "HTML", level: 80 },
    { name: "CSS", level: 75 },
    { name: "JavaScript", level: 70 },
    { name: "React", level: 70 },
    { name: "Node.js", level: 60 },
    { name: "MongoDB", level: 60 },
  ];

  return (
    <section id="skills" className="container py-5 bg-light rounded">

      <h2 className="text-primary fw-bold mb-4">Skills</h2>

      {skills.map((skill, index) => (
        <div key={index} className="mb-3">

          <label className="fw-semibold">{skill.name}</label>

          <div className="progress">
            <div
              className="progress-bar bg-primary"
              style={{ width: `${skill.level}%` }}
            >
              {skill.level}%
            </div>
          </div>

        </div>
      ))}

    </section>
  );
}

export default Skills;