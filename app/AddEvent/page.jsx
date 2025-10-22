"use client";
import { useState } from "react";
import Header from "../Header"


const AddEvent = () => {
  const [eventData, setEventData] = useState({
    title: "",
    Organization:"",
    date: "",
    specialAppearence:"",
    maximumGuest:"",
    location: "",
    registrationFee: "",
    description: "",
    image: null,
  });
  // console.log(updatedEvent);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setEventData((prev) => ({
        ...prev,
        image: files[0],
      }));
    } else {
      setEventData((prev) => ({
        ...prev,
        [name]: value,
      }));

    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");


    try {
      // Create FormData object for the request body
      const formData = new FormData();
      formData.append("title", eventData.title);
      formData.append("date", eventData.date);
      formData.append("location", eventData.location);
      formData.append("description", eventData.description);
      formData.append("specialAppearence", eventData.specialAppearence);
      formData.append("maximumGuest", eventData.maximumGuest);
      formData.append("registrationFee", eventData.registrationFee);
      formData.append("Organization", eventData.Organization);
      if (eventData.image) {
        formData.append("image", eventData.image);
      }

      // Call your Next.js API route
      const res = await fetch("api/auth/AddEvent", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setMessage("✅ Event added successfully!");
        setEventData({
          title: "",
          date: "",
          location: "",
          description: "",
          image: null,
        });
      } else {
        setMessage("❌ Error: " + data.error);
      }
    } catch (error) {
      console.error("Error adding event:", error);
      setMessage("❌ Something went wrong!");
    }

    setLoading(false);
  };

  return (
    <div>
            <Header/>
      

    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h2 style={styles.heading}>Add New Event</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="title"
            placeholder="Event Title"
            value={eventData.title}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="text"
            name="Organization"
            placeholder="Organization Name"
            value={eventData.Organization}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="text"
            name="specialAppearence"
            placeholder="Special Appearence"
            value={eventData.specialAppearence}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="date"
            name="date"
            value={eventData.date}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="number"
            id="maximumGuest"
            name="maximumGuest"
            placeholder="Maximum Guest"
            value={eventData.maximumGuest}
            style={styles.input}
            onChange={handleChange}
            min="0"
            required
          />
        
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={eventData.location}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="text"
            name="registrationFee"
            placeholder="Registration Fee"
            value={eventData.registrationFee}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <textarea
            name="description"
            placeholder="Description"
            value={eventData.description}
            onChange={handleChange}
            style={styles.textarea}
          />
          {eventData.image && (
            <p style={{ fontSize: "14px", color: "#555" }}>
              Selected: {eventData.image.name}
            </p>
          )}
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Adding..." : "Add Event"}
          </button>
        </form>

        {message && (
          <p style={{ textAlign: "center", marginTop: "15px", color: "#0070f3" }}>
            {message}
          </p>
        )}
      </div>
    </div>
      </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f5f5f5",
    color:"black",
  },
  container: {
    maxWidth: "500px",
    width: "100%",
    padding: "30px",
    borderRadius: "10px",
    backgroundColor: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    color:"black",

  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "10px",
    fontSize: "16px",
    height: "100px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "12px",
    fontSize: "16px",
    backgroundColor: "#0070f3",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};

export default AddEvent;
