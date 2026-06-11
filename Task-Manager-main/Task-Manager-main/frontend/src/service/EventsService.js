import axios from "axios";

// 🔗 Base URL
const eventsApiClient = axios.create({
  baseURL: 'http://localhost:8086/api/v1/Events',
});

// 🔹 CREATE: Add new event
export const addEvent = (eventObj) => {
  return eventsApiClient.post('/add', eventObj);
};

// 🔹 READ ALL: Get all events
export const getAllEvents = () => {
  return eventsApiClient.get('/all');
};

// 🔹 READ BY ID: Get a single event by ID
export const getEventById = (id) => {
  return eventsApiClient.get(`/${id}`);
};

// 🔹 UPDATE: Update event by ID
export const updateEvent = (id, updatedEventObj) => {
  return eventsApiClient.put(`/update/${id}`, updatedEventObj);
};

// 🔹 DELETE: Delete event by ID
export const deleteEventById = (id) => {
  return eventsApiClient.delete(`/delete/${id}`);
};
