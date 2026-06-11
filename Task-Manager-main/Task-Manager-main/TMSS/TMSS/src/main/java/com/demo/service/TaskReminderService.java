package com.demo.service;

import com.demo.model.Task;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskReminderService {

    @Autowired
    private TaskServiceImpl taskService;

    @Autowired
    private EmailService emailService;

    // Runs daily at 8 AM (adjust time as needed)
    @Scheduled(cron = "0 44 15 * * *")
    public void sendTaskReminders() {
        List<Task> tasksDueSoon = taskService.getTasksDueInDays(2);

        for (Task task : tasksDueSoon) {
            String priorityTheme = getPriorityTheme(task.getPriority());

            String subject = String.format("⏰ Reminder: Task \"%s\" is due in 2 days!", task.getTitle());

            String message = String.format(
                "Hi %s,\n\n" +
                "This is a gentle reminder that your task is due soon:\n\n" +
                "🔹 Title: %s\n" +
                "📝 Description: %s\n" +
                "📅 Due Date: %s\n" +
                "⚡ Priority: %s\n\n" +
                "👉 Theme: %s\n\n" +
                "Make sure to complete it before the deadline!\n\n" +
                "Stay productive,\n" +
                "— The TaskManagement Team\n\n" +
                "📬 support@taskmanagement.com\n" +
                "🌐 www.taskmanagement.com",
                task.getUser().getUsername(),
                task.getTitle(),
                task.getDescription(),
                task.getDueDate().toString(),
                task.getPriority().toString().toUpperCase(),
                priorityTheme
            );

            emailService.sendEmail(task.getUser().getEmail(), subject, message);
        }
    }

    private String getPriorityTheme(String priority) {
    	priority = priority.toUpperCase();
        switch (priority) {
            case "HIGH":
                return "🔥 Urgent: High Impact Task!";
            case "MEDIUM":
                return "📌 Important but Manageable";
            case "LOW":
                return "🧘 Take it Easy – Low Priority";
            default:
                return "Task Reminder";
        }
    }
}
