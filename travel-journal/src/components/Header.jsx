import { useState } from "react";
import globeLogo from "../assets/globe.png";

function Header() {
  return (
    <>
      <header className="header">
        <img src={globeLogo} alt="globe logo" className="globe" />
        <h1 className="title">my travel journal.</h1>
      </header>
    </>
  );
}

export default Header;
