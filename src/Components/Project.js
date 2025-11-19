import React from "react";

 function Projects() {
  return (
    <section id="projects" className="container py-5">
      <h2 className="text-primary fw-bold mb-4">Projects</h2>

      <div className="row g-4">

        {/* Shipping Project */}
        <div className="col-md-6">
          <div className="card shadow border-0 p-3 text-center">
            <img src="/shippingwar.png" className="w-50 mx-auto" alt="Shipping War" />
            <h5 className="mt-3 fw-bold">Shipping War</h5>
            <p>A MERN stack shipment management project.</p>

            <a href="https://github.com/your-shipping-link"
               target="_blank"
               className="btn btn-primary">
              View Project
            </a>
          </div>
        </div>

        {/* React Portfolio */}
        <div className="col-md-6">
          <div className="card shadow border-0 p-3 text-center">
            <img src="/portfolio.png" className="w-50 mx-auto" alt="Portfolio Project" />
            <h5 className="mt-3 fw-bold">React Portfolio</h5>
            <p>A personal portfolio made with React.</p>

            <a href="https://github.com/your-portfolio-link"
               target="_blank"
               className="btn btn-primary">
              View Project
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
export default Projects;