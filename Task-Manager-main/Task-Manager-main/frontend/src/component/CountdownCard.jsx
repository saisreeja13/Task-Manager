import React, { useEffect, useState } from 'react';
import './CountdownCard.css';

const CountdownCard = ({ id, title, category, dateTime, onRemove }) => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  function getTimeLeft() {
    const now = new Date();
    const distance = new Date(dateTime) - now;

    const seconds = Math.floor((distance / 1000) % 60);
    const minutes = Math.floor((distance / 1000 / 60) % 60);
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    return {
      total: distance,
      days,
      hours,
      minutes,
      seconds
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [dateTime]);

  const getCardColor = () => {
    switch (category) {
      case 'Birthday': return '#ff004f';
      case 'Meeting': return '#0047ff';
      case 'Event': return '#00b894';
      default: return '#333';
    }
  };

  return (
    <div className="countdown-card" style={{
      backgroundColor: "#9b4dcc"
,
      padding: "1.5rem",
      borderRadius: "12px",
      boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
      color: "#fff",
      fontFamily: "Segoe UI, sans-serif",
      maxWidth: "600px",
      margin: "2rem auto",
      textAlign: "center"
    }}
    >
      <div className="card-content">
        <h2>{title}</h2>
        <p>{category}</p>

        <div className="countdown-time">
          <div><span>{timeLeft.days}</span><label>days</label></div>
          <div><span>{timeLeft.hours}</span><label>hours</label></div>
          <div><span>{timeLeft.minutes}</span><label>minutes</label></div>
          <div><span>{timeLeft.seconds}</span><label>seconds</label></div>
        </div>

        <button onClick={onRemove}>Remove</button>
      </div>
    </div>
  );
};

export default CountdownCard;
