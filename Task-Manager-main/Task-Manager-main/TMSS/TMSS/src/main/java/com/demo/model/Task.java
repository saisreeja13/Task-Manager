package com.demo.model;

import javax.persistence.*;
import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "task_manager")
public class Task implements Comparable<Task> {

    @Id
    @SequenceGenerator(name = "task_seq", sequenceName = "TASK_SEQ", allocationSize = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "task_seq")
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate dueDate;

    @Column(nullable = false)
    private Boolean completed;

    @Column(nullable = false)
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate taskCreatedAt;


    @Column(name = "priority")
    private String priority;

    @Column
    private Long daysRemaining;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    @JsonIgnore
    @JsonIgnoreProperties({ "hibernateLazyInitializer", "handler" })
    private User user;

    // Constructors
    public Task() {}

    public Task(Long id, String title, String description, LocalDate dueDate, Boolean completed,
                String priority, Long daysRemaining, User user) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.completed = completed;
        this.taskCreatedAt = LocalDate.now(); // ✅ Defensive, in case constructor is used manually
        this.priority = priority;
        this.daysRemaining = daysRemaining;
        this.user = user;
    }

    // Getters and setters...

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }

    public Boolean getCompleted() { return completed; }
    public void setCompleted(Boolean completed) { this.completed = completed; }

    public LocalDate getTaskCreatedAt() { return taskCreatedAt; }
    public void setTaskCreatedAt(LocalDate taskCreatedAt) { this.taskCreatedAt = taskCreatedAt; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public Long getDaysRemaining() { return daysRemaining; }
    public void setDaysRemaining(Long daysRemaining) { this.daysRemaining = daysRemaining; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    @Override
    public int compareTo(Task otherTask) {
        int dueDateComparison = this.getDueDate().compareTo(otherTask.getDueDate());
        return dueDateComparison != 0
            ? dueDateComparison
            : this.getPriority().compareTo(otherTask.getPriority());
    }

    @Override
    public String toString() {
        return "Task [id=" + id + ", title=" + title + ", description=" + description +
                ", dueDate=" + dueDate + ", completed=" + completed +
                ", taskCreatedAt=" + taskCreatedAt + ", priority=" + priority +
                ", daysRemaining=" + daysRemaining + ", user=" + user + "]";
    }
}
