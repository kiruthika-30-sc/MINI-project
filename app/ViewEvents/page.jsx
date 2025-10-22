"use client";
import { useEffect, useState } from "react";
import "../css/ViewEvent.css";
import Header from "../Header"

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [Event_id,setEventId] = useState("");

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch("/api/auth/AddEvent");
        const data = await res.json();
        setEvents(data);
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) return <h2 className="loading">Loading events...</h2>;

  if (events.length === 0)
    return <h3 className="noEvents">No events available</h3>;

  return (
    <div>
      <Header/>
    <div className="wrapper">
      <h1 className="heading">Upcoming Events</h1>

      <div className="cardContainer" onDoubleClick={()=> window.location.href=`/Event${Event_id}`}>
        {events.map((event) => (
          
          <div key={event._id || event.title} className="card">
            {event.imageUrl && (
              <img
                src={event.imageUrl}
                alt={event.title}
                className="image"
              />
            )
            }
            
              
            <div className="cardContent">
              <h2 className="title">{event.title}</h2>
              <p className="date">
                📅 {new Date(event.date).toLocaleDateString()}
              </p>
              <p className="location">📍 {event.location}</p>
            </div>
          </div>

        ))}
      </div>
    </div>
    </div>
  );
}