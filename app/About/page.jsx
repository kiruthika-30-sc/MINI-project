"use client";
import React, { useEffect, useState } from "react";
import "../css/About.css";
import Header from "../Header"


const About = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div>
      <Header/>
    <div className="about-container">
      {/* Heading */}
      <h1 className={`about-heading ${visible ? "visible" : "hidden"}`}>
        About College Event Management System
      </h1>
        <hr></hr>
      {/* Description */}
      <p className={`about-description ${visible ? "visible" : "hidden"}`}>
        A smart platform that connects every department and spreads awareness
        about all the events happening across the college community.
      </p>

      {/* Our Aim */}
      <div
        className={`about-section-card ${
          visible ? "visible" : "hidden y-transition"
        }`}
      >
        <h2>🎯 Our Aim</h2>
        <p>
          Our main aim is to spread departmental events across the college,
          allowing students and faculty members to view, participate and
          collaborate easily.
        </p>
      </div>

      {/* What You Can Do */}
      <div
        className={`about-section-card ${
          visible ? "visible" : "hidden x-right-transition"
        }`}
      >
        <h2>⚙ What You Can Do</h2>
        <ul>
          <li>Login as a student or faculty member from any department.</li>
          <li>Post departmental events, announcements and updates.</li>
          <li>View upcoming events from other departments.</li>
          <li>Collaborate on group projects and gain new knowledge.</li>
        </ul>
      </div>

      {/* Benefits */}
      <div
        className={`about-section-card ${
          visible ? "visible" : "hidden x-left-transition"
        }`}
      >
        <h2>🌟 Benefits</h2>
        <ul>
          <li>Centralized platform for all college events.</li>
          <li>Promotes inter-department communication.</li>
          <li>Encourages teamwork and active participation.</li>
          <li>Highlights both academic and cultural achievements.</li>
        </ul>
      </div>

      {/* Vision */}
      <div
        className={`about-section-card ${
          visible ? "visible" : "hidden scale-transition"
        }`}
      >
        <h2>🚀 Vision</h2>
        <p>
          To create a unified platform that connects every department,
          encourages creativity and promotes active involvement in all college
          activities.
        </p>
      </div>

      {/* Our Team */}
      <div
        className={`about-section-card ${
          visible ? "visible" : "hidden y-transition"
        }`}
      >
        <h2>👩‍💻 Our Team</h2>
        <p>
          Developed by passionate students who aim to make event management
          simple, interactive and engaging for everyone in the college.
        </p>
      </div>

      {/* Footer */}
      <p className={`about-footer ${visible ? "visible" : "hidden"}`}>
        © {new Date().getFullYear()} College Event Management System 
      </p>
    </div>
    </div>
  );
};

export default About;
