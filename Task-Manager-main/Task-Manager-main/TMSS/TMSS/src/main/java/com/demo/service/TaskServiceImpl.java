package com.demo.service;

import com.demo.dao.TaskRepository;
import com.demo.dao.UserRepository;
import com.demo.model.Task;
import com.demo.model.User;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class TaskServiceImpl implements TaskService {
    
    @Autowired
	private TaskRepository taskRepository;
    
    @Autowired
    UserRepository userRepository;
    
    @Override
//	public Task createTask(Task task) {
//		// TODO Auto-generated method stub
//		return null;
//	}

    public Task createTask(Task task, Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

        task.setUser(user); // Ensure user is set
        return taskRepository.save(task);
    }

	public List<Task> getUserTasks(Long userId) {
        return taskRepository.findByUserId(userId);
    }
	  public List<Task> getTasksDueInDays(int daysAhead) {
	        LocalDate targetDate = LocalDate.now().plusDays(daysAhead);
	        return taskRepository.findTasksDueOnWithUsers(targetDate); // Uses JOIN FETCH
	    }
	@Override
	public List<Task> getAllTasks() {
		List<Task> tasks=taskRepository.findAll();
		System.out.println("task list in service");
		return tasks;
	}

	@Override
	public void deleteTask(Long id) {
		taskRepository.deleteById(id);
	}

	public Task getTaskById(Long id) {
	        return taskRepository.findById(id).orElse(null);
	    }

	 public Task updateTask(Task updatedTask) {
	        // Check if the task exists in the database
	        Task existingTask = taskRepository.findById(updatedTask.getId()).orElse(null);
	        
	        if (existingTask != null) {
	            // Update the existing task with the new information
	            existingTask.setTitle(updatedTask.getTitle());
	            
	            existingTask.setDescription(updatedTask.getDescription());
	            existingTask.setDueDate(updatedTask.getDueDate());

	            // Save the updated task
	            return taskRepository.save(existingTask);
	        } else {
	            // Task not found, return null or handle as appropriate
	            return null;
	        }
	    }

	 @Override
	 public void markTaskAsDone(Long id) {
	     // Retrieve the task from the database using the provided id
	     Optional<Task> optionalTask = taskRepository.findById(id);
	     
	     // Check if the task exists
	     if (optionalTask.isPresent()) {
	         // Get the task object from the Optional
	         Task task = optionalTask.get();
	         
	         // Update the task status to mark it as done
	         task.setCompleted(true); // Assuming there's a boolean field 'done' in the Task entity
	         
	         // Save the updated task back to the database
	         taskRepository.save(task);
	     } else {
	         // Handle the case where the task with the given id doesn't exist
	         throw new NoSuchElementException("Task with id " + id + " not found");
	     }
	 }

	@Override
	public List<Task> findAllByOrderByDueDateAsc() {
		return taskRepository.findAllByOrderByDueDateAsc();
		 
	}

	@Override
	public List<Task> findAllByOrderByDueDateDesc() {
		// TODO Auto-generated method stub
		return taskRepository.findAllByOrderByDueDateDesc();
	}
	@Override
	public List<Task> getAllTasksForUser(Long userId) {
	  
	    return taskRepository.findByUserId(userId);
	}
	@Override
	public List<Task> getAllTasksForUserSortedByDueDate(Long userId) {
	    return taskRepository.findByUserIdOrderByDueDateAsc(userId);
	}

	@Override
	public List<Task> getAllTasksSortedByDueDate() {
	    return taskRepository.findAllByOrderByDueDateAsc();
	}

	@Override
	public List<Task> getAllTasksForUserSortedByDueDateDesc(Long userId) {
	    return taskRepository.findByUserIdOrderByDueDateDesc(userId);
	}

	@Override
	public List<Task> getAllTasksSortedByDueDateDesc() {
	    return taskRepository.findAllByOrderByDueDateDesc();
	}

	public List<Task> getTasksDueInDays(long days) {
	    List<Task> allTasks = taskRepository.findAll(); // You can optimize this later
	    return allTasks.stream()
	            .filter(task -> !task.getCompleted()
	                    && task.getDueDate() != null
	                    && ChronoUnit.DAYS.between(LocalDate.now(), task.getDueDate()) == days)
	            .collect(Collectors.toList());
	}

	



	
    


}
