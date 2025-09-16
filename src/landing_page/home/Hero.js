import React from "react";

function Hero() {
  return (
    <div
      className="container-fluid"
      style={{ backgroundColor: "rgb(229, 231, 235)" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-6 mt-5 mb-5">
            <h1>Your Health is Our Top Priority</h1>
            <p className="text-muted">
              Experience world-class healthcare with our team of expert doctors,
              state-of-the-art facilities, and patient-centered approach to
              medicine.
            </p>
            <button
              className="btn"
              style={{ backgroundColor: "rgba(22, 28, 36, 1)", color: "white" }}
            >
              Book Appointment
            </button>
            <button
              className="btn mx-4"
              style={{
                backgroundColor: "white",
                color: "black",
                border: "2px solid rgba(22, 28, 36, 1)",
              }}
            >
              Learn more
            </button>
          </div>
          <div className="col-6 mt-4 mb-5">
            <img
              src="/media/heroimg.jpg"
              style={{ width: "95%", height: "115%", borderRadius: "10px" }}
            ></img>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
