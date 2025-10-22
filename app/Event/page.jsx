"use client";
import React from "react";
import "../css/Event.css"; 
import { useRouter } from "next/navigation";

const Event = () => {
  const router = useRouter();

  const event = {
    id: "",
    name: "",
    date: "",
   Registrationfee: "",
    maxGuest: "",
    description: "",
    SpecialAppearance: "",
    OrganizationName: "",
    Location: "",
    imageUrl: "/event1.jpg",
  };

  const handleLoginToJoin = () => {
    router.push("/UserRegistration");
  };

  const handleViewPrograms = () => {
    alert("Viewing programs for " + event.name);
  };

  return (
    <div className="event-details-page-wrapper">
      <h1>Details of Event</h1>
      <div className="event-details-container">
        <div className="event-image-section">
          <img src={event.imageUrl} alt={event.name} />
        </div>

        <div className="event-info-section">
          <table className="event-info-table">
            <tbody>
              <tr>
                <td className="label-box">Event Title </td>
                <td className="value-box">{event.name}</td>
              </tr>
              <tr>
                <td className="label-box">Special Appearance</td>
                <td className="value-box">{event.SpecialAppearance}</td>
              </tr>
               <tr>
                <td className="label-box">Organization Name</td>
                <td className="value-box">{event.OrganizationName}</td>
              </tr>
         
               <tr>
                <td className="label-box">Date</td>
                <td className="value-box">{event.date}</td>
              </tr>
            
             
              <tr>
                <td className="label-box">Maximum Guest</td>
                <td className="value-box">{event.maxGuest}</td>
              </tr>
            
              
              <tr>
                <td className="label-box">Location </td>
                <td className="value-box">{event.Location}</td>
              </tr>
              <tr>
                <td className="label-box"> Registration fee</td>
                <td className="value-box">{event.Registratiofee}</td>
              </tr>
              <tr>
                <td className="label-box">Description</td>
                <td className="value-box">{event.description}</td>
              </tr>
            </tbody>
          </table>

          <button onClick={handleLoginToJoin} className="login-to-join-button">
            Join Event
          </button>
        </div>
      </div>
    </div>
  );
};

export default Event;