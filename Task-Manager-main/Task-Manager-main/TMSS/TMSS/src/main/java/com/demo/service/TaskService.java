package com.demo.service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

import com.demo.model.Task;

public interface TaskService {
	Task createTask(Task task ,Long userId);

	List<Task> getAllTasks();

	void deleteTask(Long id);

	Task getTaskById(Long taskid);

	Task updateTask(Task updatedTask);

	void markTaskAsDone(Long id);

	List<Task> findAllByOrderByDueDateAsc();

	List<Task> findAllByOrderByDueDateDesc();

	List<Task> getAllTasksForUser(Long userId);

	List<Task> getAllTasksForUserSortedByDueDate(Long userId);

	List<Task> getAllTasksSortedByDueDate();

	List<Task> getAllTasksForUserSortedByDueDateDesc(Long userId);

	List<Task> getAllTasksSortedByDueDateDesc();

//    ApiResponse getTaskById(Integer taskId);
//
//    List<Task> getAllTasks(Long userId);
//
//    ApiResponse updateTask(Task task, Integer id);
//
//    public void deleteTask(Integer id);
//
//    ApiResponse doneTask(Integer id);
//
//    ApiResponse pendingTask(Integer id);
	

	
}
