import React from "react";

function AboutPage() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6">
          <h2>About HealthCare Plus</h2>
          <p>
            For over 15 years, HealthCare Plus has been at the forefront of
            medical excellence, providing compassionate care and innovative
            treatments to our community.
          </p>
          <br />
          <h4>Our Mission</h4>
          <p>
            To provide exceptional healthcare services that improve the quality
            of life for our patients and their families through compassionate
            care, clinical excellence, and innovative medical practices.
          </p>
          <br />
          <h4>Our Values</h4>
          <ul>
            <li>
              <p>Compassion: We treat every patient with empathy and respect</p>
            </li>
            <li>
              <p>
                Excellence: We strive for the highest standards in medical care
              </p>
            </li>
            <li>
              <p>Innovation: We embrace new technologies and treatments</p>
            </li>
          </ul>
        </div>
        <div className="col-6">
          <img
            src="/media/aboutimg.jpg"
            alt="about"
            style={{ width: "95%", height: "90%" }}
          />
        </div>
      </div>
      <div className="row mt-5">
        <div
          className="col"
          style={{
            border: "1px solid black",
            borderRadius: "10%",
            height: "80%",
            width: "100%",
          }}
        >
          <div className="text-center">
            <i class="fa-regular fa-user fa-2x" style={{ height: "100%" }}></i>
            <h2>50,000+</h2>
            <p>
              Patients Served <br />{" "}
              <span className="text-muted">
                Trusted by thousands of families
              </span>
            </p>
          </div>
        </div>
        <div className="col">
          <div className="text-center">
            <i class="fa-regular fa-user fa-2x" style={{ height: "100%" }}></i>
            <h2>50,000+</h2>
            <p>
              Patients Served <br />{" "}
              <span className="text-muted">
                Trusted by thousands of families
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
