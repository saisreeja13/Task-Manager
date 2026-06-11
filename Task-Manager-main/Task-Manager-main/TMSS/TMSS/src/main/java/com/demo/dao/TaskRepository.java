package com.demo.dao;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.demo.model.Task;

@Repository
public interface TaskRepository extends JpaRepository<Task,Long>{

	List<Task> findAllByOrderByDueDateAsc();

	List<Task> findAllByOrderByDueDateDesc();
	
	List<Task> findByUserId(Long userId);

	List<Task> findByUserIdOrderByDueDateAsc(Long userId);

	List<Task> findByUserIdOrderByDueDateDesc(Long userId);
	 @Query("SELECT t FROM Task t JOIN FETCH t.user WHERE t.dueDate = :dueDate")
	    List<Task> findTasksDueOnWithUsers(@Param("dueDate") LocalDate dueDate);
	 
	 @Query("SELECT t FROM Task t WHERE t.user.id = :userId")
	 List<Task> getTasksByUserId(@Param("userId") Long userId);



}
