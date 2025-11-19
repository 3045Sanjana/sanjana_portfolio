import React from "react";

 function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4 sticky-top shadow">
      <a className="navbar-brand fw-bold" href="#home">Sanjana</a>

      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="nav">
        <ul className="navbar-nav ms-auto gap-3 fw-semibold">
          <li><a className="nav-link" href="#home">Home</a></li>
          <li><a className="nav-link" href="#about">About</a></li>
          <li><a className="nav-link" href="#skills">Skills</a></li>
          <li><a className="nav-link" href="#projects">Projects</a></li>
          <li><a className="nav-link" href="#contact">Contact</a></li>

          <li>
            <a className="nav-link" href="/resume.pdf" download>Resume</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;