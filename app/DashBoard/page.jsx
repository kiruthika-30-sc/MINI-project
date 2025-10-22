"use client";
import { useState,useEffect } from "react";
import Link from "next/link";
import "../css/DashBoard.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";


function DashBoard() {

useEffect(() => {
  const timer = setTimeout(() => {
    getUser();
  }, 10);
  return () => clearTimeout(timer);
}, []);

  const [menuOpen, setMenuOpen] = useState(false);
  const [events, setEvents] = useState([]);

  async function getUser()
  {        
  const res = await fetch("/api/auth/Get_Event")

  const data= await res.json();
  console.log("hi",data);
  setEvents(data);
  }

  return (
    <>
      <div id="body">
        
        <header className="dashboard-header">
          <h1 className="logo">College Event Management System</h1>

          <div>
            <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
              <Link href="/DashBoard">Home</Link>
              <Link href="/About">About</Link>
              <Link href="/ViewEvents">ViewEvents</Link>
              <Link href="/AddEvent">AddEvent</Link>
            </nav>
          </div>

          <div
            className={`menu-toggle ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </header>

        <div id="poster">
          <img id="post_img" src="poster.jpg" alt="Poster" />
        </div>


      {events.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No blogs yet. Check back soon!
        </p>
      ) : (
        <div className="carousel-container">
          <h2 className="carousel-title">Upcoming Events</h2>
          <Slider
            dots={false}
            infinite={true}
            speed={600}
            slidesToShow={3}
            slidesToScroll={1}
            autoplay={true}
            autoplaySpeed={2500}
            arrows={true}
            responsive={[
              {
                breakpoint: 1024,
                settings: { slidesToShow: 2 },
              },
              {
                breakpoint: 600,
                settings: { slidesToShow: 1 },
              },
            ]}
          >
            {events.map((obj) => (
              <div className="content-frame" key={obj._id}>
                <img className="img-1" src={obj.imageUrl} alt={obj.title} />
                <div className="content-desc">
                  <h3>{obj.title}</h3>
                  <p>{obj.description}</p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
)}
          


      
      </div>
      
    </>
  );
}

export default DashBoard;