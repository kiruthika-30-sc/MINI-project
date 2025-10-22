"use client"; 
import React, { useState } from "react";
import "../css/JoinEvent.css"; 

const JoinEvent = () => {
  const [formData, setFormData] = useState({
    eventTitle: "",
    eventTheme: "",
    eventStatus: "",
    minimumGuest: "",
    maximumGuest: "",
    date: "",
    photo: null, 
    description: "",
    
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: type === "file" ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
   
    alert("Event registration submitted!");
  };

  const handleReset = () => {
    setFormData({
      eventTitle: "",
      eventTheme: "",
      eventStatus: "",
      minimumGuest: "",
      maximumGuest: "",
      date: "",
      photo: null,
      description: "",
    });
   
  };

  return (
    <div className="event-registration-container">
      <div className="event-registration-form">
        <h2 className="form-header">Event Registration</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="eventTitle">Event Title</label>
            <input
              type="text"
              id="eventTitle"
              name="eventTitle"
              value={formData.eventTitle}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="eventTheme">Event Theme</label>
            <select
              id="eventTheme"
              name="eventTheme"
              value={formData.eventTheme}
              onChange={handleChange}
              required
            >
              <option value="">Please Select</option>
              <option value="academic">Academic</option>
              <option value="cultural">Cultural</option>
              <option value="sports">Sports</option>
              <option value="technical">Technical</option>

            </select>
          </div>

          <div className="form-group">
            <label htmlFor="eventStatus">Event Status</label>
            <select
              id="eventStatus"
              name="eventStatus"
              value={formData.eventStatus}
              onChange={handleChange}
              required
            >
              <option value="">Please Select</option>
              <option value="upcoming">Upcoming</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="minimumGuest">Minimum Guest</label>
            <input
              type="number"
              id="minimumGuest"
              name="minimumGuest"
              value={formData.minimumGuest}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="maximumGuest">Maximum Guest</label>
            <input
              type="number"
              id="maximumGuest"
              name="maximumGuest"
              value={formData.maximumGuest}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="photo">Photo</label>
            <input
              type="file"
              id="photo"
              name="photo"
              onChange={handleChange}
             
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              required
            ></textarea>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-button">
              Submit
            </button>
            <button type="button" onClick={handleReset} className="reset-button">
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JoinEvent;