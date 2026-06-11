package com.demo.controller;

import com.demo.model.Events;
import com.demo.service.EventsService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping("/api/v1/Events")
public class EventsController {

    @Autowired
    private EventsService eventsService;

    // 🔹 CREATE
    @PostMapping("/add")
    public Events saveEvents(@RequestBody Events events) {
        return eventsService.saveevents(events);
    }

    // 🔹 READ ALL
    @GetMapping("/all")
    public List<Events> getAllEvents() {
        return eventsService.getAllEvents();
    }

    // 🔹 READ BY ID
    @GetMapping("/{id}")
    public Optional<Events> getEventById(@PathVariable Long id) {
        return eventsService.getEventById(id);
    }

    // 🔹 UPDATE
    @PutMapping("/update/{id}")
    public Events updateEvent(@PathVariable Long id, @RequestBody Events updatedEvent) {
        return eventsService.updateEvent(id, updatedEvent);
    }

    // 🔹 DELETE
    @DeleteMapping("/delete/{id}")
    public Events deleteById(@PathVariable("id") Long id) {
        return eventsService.deletebyEvents(id);
    }
}
