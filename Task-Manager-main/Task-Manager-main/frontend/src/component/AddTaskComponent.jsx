import React, { useState } from "react";
import { createTask } from "../service/TaskApiService";
import { Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";
import '../css/AddTaskComponent.css'

const AddTaskComponent = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [priority, setPriority] = useState('low');
    const [completed, setCompleted] = useState(false);

    // Format taskCreatedAt like "Thu Jun 26 2025"
    const taskCreatedAt = new Date().toISOString().slice(0, 10); // "2025-06-26"



    const navigate = useNavigate();
    const userId = sessionStorage["userid"];

    const [errors, setErrors] = useState({
        title: '',
        description: '',
        dueDate: ''
    });

    function saveTask(event) {
        event.preventDefault();

        if (validateForm()) {
            const taskObj = {
                title,
                description,
                dueDate,
                priority,
                completed,
                taskCreatedAt, // Send formatted date string
            };

            createTask(taskObj, userId)
                .then(() => navigate('/tasks'))
                .catch(error => console.error(error));
        }
    }

    function validateForm() {
        let valid = true;
        const errorsCopy = { ...errors };

        if (!title.trim()) {
            errorsCopy.title = 'Title field is required';
            valid = false;
        } else {
            errorsCopy.title = '';
        }

        if (!description.trim()) {
            errorsCopy.description = 'Description field is required';
            valid = false;
        } else {
            errorsCopy.description = '';
        }

        if (!dueDate.trim()) {
            errorsCopy.dueDate = 'Due date field is required';
            valid = false;
        } else {
            errorsCopy.dueDate = '';
        }

        setErrors(errorsCopy);
        return valid;
    }

    return (
        <div className="center-in-page">
            <Container>
                <Row className="justify-content-center align-items-center">
                    <Col lg={6}>
                        <p className="fs-3">Add Task</p>
                        <form className="bg-light shadow-lg p-4">
                            <div className="form-group mb-2">
                                <input
                                    type="text"
                                    placeholder="Title"
                                    name="title"
                                    className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                                    value={title}
                                    onChange={(event) => setTitle(event.target.value)}
                                />
                                {errors.title && <div className="invalid-feedback">{errors.title}</div>}
                            </div>
                            <div className="form-group mb-2">
                                <textarea
                                    placeholder="Description"
                                    name="description"
                                    className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                                    value={description}
                                    onChange={(event) => setDescription(event.target.value)}
                                />
                                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                            </div>
                            <label className="mb-1">Due Date</label>
                            <div className="form-group mb-2">
                                <input
                                    type="date"
                                    placeholder="Due Date"
                                    name="dueDate"
                                    className={`form-control ${errors.dueDate ? 'is-invalid' : ''}`}
                                    value={dueDate}
                                    onChange={(event) => setDueDate(event.target.value)}
                                />
                                {errors.dueDate && <div className="invalid-feedback">{errors.dueDate}</div>}
                            </div>
                            <div className="form-group mb-2">
                                <label>Priority:</label>
                                <div>
                                    {["low", "medium", "high"].map((level) => (
                                        <div className="form-check form-check-inline" key={level}>
                                            <input
                                                type="radio"
                                                id={`${level}Priority`}
                                                name="priority"
                                                value={level}
                                                checked={priority === level}
                                                onChange={() => setPriority(level)}
                                            />
                                            <label htmlFor={`${level}Priority`} className="form-check-label">
                                                {level.charAt(0).toUpperCase() + level.slice(1)}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>


                            <button className="btn btn-dark w-100 mt-3" onClick={(event) => saveTask(event)} style={{ background: '#6a1b9a' }}>Create Task</button>
                        </form>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default AddTaskComponent;
