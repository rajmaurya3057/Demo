import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div
      className="container-fluid mt-5"
      style={{ backgroundColor: "rgba(22, 28, 36, 1)", color: "white" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-3  mt-4 mb-4">
            <h3 style={{ fontSize: "25px" }}>HealthCare Plus</h3>
            <p>Caring for your health</p>
            <p style={{ fontSize: "10px", color: "rgb(156, 163, 175)" }}>
              Providing exceptional healthcare <br />
              services with compassion, clinical
              <br /> excellence, and innovative medical
              <br /> practices since 2008.
            </p>
            <i class="fa-brands fa-facebook "></i>&nbsp;&nbsp;
            <i class="fa-brands fa-twitter"></i>&nbsp;&nbsp;
            <i class="fa-brands fa-instagram"></i>&nbsp;&nbsp;
            <i class="fa-brands fa-linkedin"></i>
          </div>

          <div className="col-3  mt-4 " style={{ fontSize: "12px" }}>
            Quick Links
            <br />
            <br />
            <Link
              style={{
                textDecoration: "none",
                color: "rgb(156, 163, 175)",
              }}
              to="/home"
            >
              Home
            </Link>
            <br />
            <Link
              style={{ textDecoration: "none", color: "rgb(156, 163, 175)" }}
              to="/services"
            >
              Services
            </Link>
            <br />
            <Link
              style={{ textDecoration: "none", color: "rgb(156, 163, 175)" }}
              to="/doctors"
            >
              Doctors
            </Link>
            <br />
            <Link
              style={{ textDecoration: "none", color: "rgb(156, 163, 175)" }}
              to="/about"
            >
              About
            </Link>
            <br />
            <Link
              style={{ textDecoration: "none", color: "rgb(156, 163, 175)" }}
              to="/contact"
            >
              Contact
            </Link>
          </div>
          <div className="col-3  mt-4" style={{ fontSize: "12px" }}>
            Services
            <br /> <br />
            <Link
              style={{ textDecoration: "none", color: "rgb(156, 163, 175)" }}
              to="/home"
            >
              Cardiology
            </Link>
            <br />
            <Link
              style={{ textDecoration: "none", color: "rgb(156, 163, 175)" }}
              to="/services"
            >
              Neurology
            </Link>
            <br />
            <Link
              style={{ textDecoration: "none", color: "rgb(156, 163, 175)" }}
              to="/doctors"
            >
              Orthopedics
            </Link>
            <br />
            <Link
              style={{ textDecoration: "none", color: "rgb(156, 163, 175)" }}
              to="/about"
            >
              Pediatrics
            </Link>
            <br />
            <Link
              style={{ textDecoration: "none", color: "rgb(156, 163, 175)" }}
              to="/contact"
            >
              Emergency Care
            </Link>
          </div>
          <div className="col-3 mt-4" style={{ fontSize: "12px" }}>
            Contact Info
            <br /> <br />
            <p style={{ color: "rgb(156, 163, 175)" }}>
              123 Healthcare Avenue Medical City, MC 12345 Emergency: (555)
              123-4567 General: (555) 987-6543 info@healthcareplus.com
            </p>
          </div>
        </div>
        <hr />
        <div
          className="row"
          style={{ fontSize: "15px", color: "rgb(107, 114, 128)" }}
        >
          <div className="col-6 mb-4">
            © 2025 HealthCare Plus. All rights reserved.
          </div>
          <div className="col-2">
            <a>Privacy Policy</a>
          </div>
          <div className="col-2">Terms of Service</div>
          <div className="col-2">Patient Rights</div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
