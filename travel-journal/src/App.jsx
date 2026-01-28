import { useState } from "react";
import Header from "./components/Header.jsx";
import Card from "./components/Card.jsx";

function App() {
  return (
    <>
      <Header />
      <Card
        country="Japan"
        location="Mount Fuji"
        date="12 Jan 2021 - 24 Jan 2021"
        desc="Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists."
      />
    </>
  );
}

export default App;
