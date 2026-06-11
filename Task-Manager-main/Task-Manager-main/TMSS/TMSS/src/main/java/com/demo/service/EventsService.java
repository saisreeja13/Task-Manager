package com.demo.service;

import com.demo.dao.EventRepository;
import com.demo.model.Events;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EventsService {

    @Autowired
    EventRepository eventsRepository;

    public Events saveevents(Events events) {
        return eventsRepository.save(events);
    }

    public List<Events> getAllEvents() {
        return eventsRepository.findAll();
    }

    public Optional<Events> getEventById(Long id) {
        return eventsRepository.findById(id);
    }

    public Events updateEvent(Long id, Events updatedEvent) {
        return eventsRepository.findById(id).map(existing -> {
            existing.setEventName(updatedEvent.getEventName());
            existing.setEventDate(updatedEvent.getEventDate());
            existing.setCategory(updatedEvent.getCategory());
            return eventsRepository.save(existing);
        }).orElseThrow(() -> new RuntimeException("Event not found with id " + id));
    }

    public Events deletebyEvents(Long id) {
        Optional<Events> event = eventsRepository.findById(id);
        event.ifPresent(eventsRepository::delete);
        return event.orElse(null);
    }
}
