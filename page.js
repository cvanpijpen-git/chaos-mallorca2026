"use client";
import { useState, useEffect } from "react";

export default function ChaosMallorcaApp() {
  const departureDate = new Date("2026-05-27T12:30:00");
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = departureDate - now;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);

      setTimeLeft({ days, hours, minutes });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const [packingList, setPackingList] = useState([
    { item: "Chaos das", checked: false },
    { item: "Spencer", checked: false },
    { item: "Hip linnen overhemd", checked: false },
    { item: "Stevige sportieve schoenen (geen brogues)", checked: false },
    { item: "Herstel en hydrateer poeders", checked: false }
  ]);

  const toggleItem = (index) => {
    const updated = [...packingList];
    updated[index].checked = !updated[index].checked;
    setPackingList(updated);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>CHAOS XXX 🌴</h1>

      <h2>⏳ Countdown</h2>
      <p>{timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m</p>

      <h2>🎒 Packing List</h2>
      <ul>
        {packingList.map((item, i) => (
          <li key={i}>
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => toggleItem(i)}
            />
            <span style={{
              marginLeft: 8,
              textDecoration: item.checked ? "line-through" : "none"
            }}>
              {item.item}
            </span>
          </li>
        ))}
      </ul>

      <h2>🗺️ Maps</h2>
      <ul>
        <li><a href="https://www.google.com/maps/place/Palma+de+Mallorca" target="_blank">Palma de Mallorca</a></li>
        <li><a href="https://www.google.com/maps/place/Palma+de+Mallorca+Airport" target="_blank">Mallorca Airport</a></li>
        <li><a href="https://www.google.com/maps/place/Mallorca" target="_blank">Mallorca Island</a></li>
        <li><a href="https://www.google.com/maps/place/Port+de+Pollença" target="_blank">Port de Pollença</a></li>
      </ul>

      <h2>🗣️ Travel Tips</h2>
      <p>Una cerveza, por favor 🍺</p>
      <p>¿Dónde está el baño?</p>
    </div>
  );
}
