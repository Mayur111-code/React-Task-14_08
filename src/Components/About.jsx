import React from "react";
import simple2 from "../assets/simple2.jpeg";

const About = (props) => {
  return (
    <>
      <hr />

      <h1 style={{ textAlign: "center", backgroundColor: "red" }}>About</h1>
      <h2
        style={{ color: "green", backgroundColor: "gray", textAlign: "center" }}
      >
        Welcome To About
      </h2>
      <div style={{ textAlign: "center" }}>
        <img src={simple2} style={{ width: "300px" }} alt="" />
      </div>

       <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
  <div className="card" style={{ width: "18rem", textAlign: "center", backgroundColor: "grey", color: "red" }}>
    <div className="card-body">
      <h5 className="card-title">{props.name}</h5>
      <h5 className="card-text">{props.email}</h5>
      <h5 className="card-text">{props.role}</h5>
    </div>
  </div>
</div>


    </>
  );
};

export default About;
