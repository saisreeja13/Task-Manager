package com.demo.controller;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.demo.model.Task;
import com.demo.model.User;
import com.demo.service.EmailService;
import com.demo.service.TaskService;
import com.demo.service.UserService;

@RestController
@RequestMapping("/api/v1/tasks")
@CrossOrigin(origins = "http://localhost:3000")
public class TaskController {

    private final TaskService taskService;

    @Autowired
    EmailService emailService;
    
    @Autowired
    private UserService userService;
    

    @Autowired
    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }
    
    @GetMapping("/days/{taskid}")
    public Long days(@PathVariable Long taskid) {
        Task task = taskService.getTaskById(taskid);
        if (task == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found");
        }
        return task.getDaysRemaining();
    }

    @PostMapping("/addnewtask/{userId}")
    public ResponseEntity<Object> createTask(@RequestBody Task taskRequest, @PathVariable Long userId) {
        try {
            User user = userService.getUserById(userId);
            if (user == null) {
                return new ResponseEntity<>("User not found", HttpStatus.BAD_REQUEST);
            }
            List<Task> existingTasks = taskService.getAllTasksForUser(userId);
            boolean isFirstTask = (existingTasks == null || existingTasks.isEmpty());

            Task task = new Task();
            task.setTitle(taskRequest.getTitle());
            task.setDescription(taskRequest.getDescription());
            task.setDueDate(taskRequest.getDueDate());
            task.setPriority(taskRequest.getPriority());
            task.setCompleted(taskRequest.getCompleted());
            task.setTaskCreatedAt(LocalDate.now());

            task.getDaysRemaining();
            task.setUser(user);

            Task createdTask = taskService.createTask(task, userId);

            if (isFirstTask) {
                String subject = "📝 Your First Task Has Been Created – Let’s Get Started!";
                String text = "Hi " + user.getUsername() + ",\n\n"
                    + "Awesome! You’ve just added your first task in TaskManagement – great step towards organizing your workflow!\n\n"
                    + "🔹 Task Title: " + task.getTitle() + "\n"
                    + "📝 Description: " + task.getDescription() + "\n"
                    + "📅 Due Date: " + task.getDueDate().toString() + "\n\n"
                    + "You can view and manage this task anytime by visiting your dashboard.\n"
                    + "Tip: Set reminders and priorities to stay on top of your goals.\n\n"
                    + "Keep up the momentum!\n"
                    + "— The TaskManagement Team\n\n"
                    + "📬 support@taskmanagement.com\n"
                    + "🌐 www.taskmanagement.com";

                emailService.sendEmail(user.getEmail(), subject, text);
            }

            return new ResponseEntity<>(createdTask, HttpStatus.CREATED);

        } catch (Exception e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.BAD_REQUEST);
        }
    }


    @GetMapping("/getall/{userId}")
    public ResponseEntity<List<Task>> getAllTasks(@PathVariable Long userId) {
        List<Task> tasks = taskService.getAllTasksForUser(userId);
        return new ResponseEntity<>(tasks, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Task> updateTask(@PathVariable Long id, @RequestBody Task updatedTask) {
        Task existingTask = taskService.getTaskById(id);
        if (existingTask != null) {
            updatedTask.setId(id);
            
            updatedTask.getDaysRemaining();

            Task result = taskService.updateTask(updatedTask);
            return ResponseEntity.ok(result);
        } else {
            return new ResponseEntity<>(HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        taskService.deleteTask(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PatchMapping("/{id}/task-done")
    public ResponseEntity<String> markTaskAsDone(@PathVariable Long id) {
        taskService.markTaskAsDone(id);
        return ResponseEntity.ok("Task marked as done successfully");
    }

    @GetMapping("/getTaskbyid/{id}")
    public ResponseEntity<Task> getTaskById(@PathVariable Long id) {
        Task task = taskService.getTaskById(id);
        return task != null ? ResponseEntity.ok(task) : new ResponseEntity<>(HttpStatus.NOT_FOUND);
    }

    @GetMapping("/sortedByDueDate")
    public ResponseEntity<List<Task>> getAllTasksSortedByDueDate(@RequestParam(required = false) Long userId) {
        List<Task> tasks = userId != null
                ? taskService.getAllTasksForUserSortedByDueDate(userId)
                : taskService.getAllTasksSortedByDueDate();

        return new ResponseEntity<>(tasks, HttpStatus.OK);
    }

    @GetMapping("/sortedByDueDateDesc")
    public ResponseEntity<List<Task>> getAllTasksSortedByDueDateDesc(@RequestParam(required = false) Long userId) {
        List<Task> tasks = userId != null
                ? taskService.getAllTasksForUserSortedByDueDateDesc(userId)
                : taskService.getAllTasksSortedByDueDateDesc();

        return new ResponseEntity<>(tasks, HttpStatus.OK);
    }
}
