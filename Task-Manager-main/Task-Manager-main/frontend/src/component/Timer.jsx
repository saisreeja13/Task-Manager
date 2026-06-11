import React, { useState, useEffect } from 'react';
import CountdownCard from './CountdownCard';
import './Timer.css';
import { addEvent, deleteEventById, getAllEvents } from '../service/EventsService';

const Timer = () => {
  const [timers, setTimers] = useState([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [dateTime, setDateTime] = useState('');

  useEffect(() => {
    fetchTimers();
  }, []);

  const fetchTimers = async () => {
    try {
      const response = await getAllEvents();
      const updatedTimers = response.data.map(event => ({
        id: event.id,
        title: event.eventName,
        category: event.category,
        dateTime: new Date(event.eventDate)
      }));
      setTimers(updatedTimers);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  const addTimer = async () => {
    if (title && category && dateTime) {
      const isoDateTime = new Date(dateTime).toISOString().slice(0, 19);
      const eventObj = {
        eventName: title,
        eventDate: isoDateTime,
        category
      };
      try {
        await addEvent(eventObj);
        fetchTimers();
        setTitle('');
        setCategory('');
        setDateTime('');
      } catch (error) {
        console.error("Error adding event:", error);
      }
    }
  };

  const removeTimer = async (id) => {
    try {
      await deleteEventById(id);
      fetchTimers();
    } catch (error) {
      console.error("Error deleting event:", error);
    }
  };

  return (
    <div className="timer-wrapper">
      <h2 className='timer-h2'>Add Timer</h2>
      <div className="form-container">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input-field"
        />

        <textarea
          placeholder="Description (optional)"
          className="input-field"
        ></textarea>

        <label>Due Date</label>
        <input
          type="datetime-local"
          step="1"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
          className="input-field"
        />

        <label>Category:</label>
        <div className="radio-group">
          <label><input type="radio" value="Birthday" checked={category === "Birthday"} onChange={(e) => setCategory(e.target.value)} /> Birthday</label>
          <label><input type="radio" value="Meeting" checked={category === "Meeting"} onChange={(e) => setCategory(e.target.value)} /> Meeting</label>
          <label><input type="radio" value="Event" checked={category === "Event"} onChange={(e) => setCategory(e.target.value)} /> Event</label>
        </div>

        <button className="submit-btn" onClick={addTimer}>Create Timer</button>
      </div>

      <div className="cards">
        {timers.map(timer => (
          <CountdownCard
            key={timer.id}
            {...timer}
            onRemove={() => removeTimer(timer.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Timer;
