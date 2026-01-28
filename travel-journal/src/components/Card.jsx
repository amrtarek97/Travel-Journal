import { useState } from "react";
import locationIcon from "../assets/marker.png";
import fuji from "../assets/fuji.png";

function Card(props) {
  return (
    <>
      <section className="card-container">
        <img src={fuji} alt="image of mount Fuji" className="main-image" />
        <div className="card-right">
          <div className="location-text">
            <div className="location-name">
              <img
                src={locationIcon}
                alt="location marker"
                className="location-icon"
              />
              <p className="country-name">{props.country}</p>
            </div>
            <div className="location-link">
              <a href="#" className="location-link">
                View on Google Maps
              </a>
            </div>
          </div>
          <h2 className="card-title">{props.location}</h2>
          <p className="dates-text">{props.date}</p>
          <p className="card-text">{props.desc}</p>
        </div>
      </section>
    </>
  );
}

export default Card;
