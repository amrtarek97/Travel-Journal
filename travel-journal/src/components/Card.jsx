import { useState } from "react";
import locationIcon from "../assets/marker.png";
import fuji from "../assets/fuji.png";

function Card() {
  return (
    <>
      <section className="card-container">
        <img src={fuji} alt="image of mount Fuji" className="fuji-image" />
        <div className="card-right">
          <div className="location-text">
            <div className="location-name">
              <img
                src={locationIcon}
                alt="location marker"
                className="location-icon"
              />
              <p className="country-name">Japan</p>
            </div>
            <div className="location-link">
              <a href="#" className="location-link">
                View on Google Maps
              </a>
            </div>
          </div>
          <h2 className="card-title">Mount Fuji</h2>
          <p className="dates-text">12 Jan 2021 - 24 Jan 2021</p>
          <p className="card-text">
            Mount Fuji is the tallest mountain in Japan, standing at 3,776
            meters (12,380 feet). Mount Fuji is the single most popular tourist
            site in Japan, for both Japanese and foreign tourists.
          </p>
        </div>
      </section>
    </>
  );
}

export default Card;
