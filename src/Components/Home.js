import React from "react";

 function Home() {
  return (
    <section id="home" className="container py-5 d-flex flex-column flex-md-row align-items-center justify-content-between">

      <div>
        <h1 className="display-4 fw-bold text-primary">S@njana Sharma</h1>
        <p className="lead text-secondary">Frontend Developer | MERN Stack Developer</p>

        <a href="/resume.pdf" download className="btn btn-primary mt-3">
          Download Resume
        </a>
      </div>

      <img
        src="/imag.jpg"
        alt="me"
        className="rounded-circle border border-primary shadow mt-4 mt-md-0"
        style={{ width: "180px", height: "180px" }}
      />

    </section>
  );
}

export default Home;