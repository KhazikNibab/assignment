import React, { useState } from "react";
import { Form, Button, Container } from "react-bootstrap";
import { addLessons } from "../api/Api";
import { useNavigate } from "react-router-dom";

const AddLessonPage = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        lessonTitle: "",
        lessonImage: "",
        estimatedTime: "",
        level: "N5",
        isCompleted: false
    });

    const [errors, setErrors] = useState({});

    const validate = () => {
        let newErrors = {};

        if (!form.lessonTitle.trim() || form.lessonTitle.trim().split(" ").length < 2) {
            newErrors.lessonTitle = "Lesson title must contain more than 1 word.";
        }

        const urlRegex = /^(https?:\/\/)([\w\-]+\.)+[\w\-]+(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/;
        if (!urlRegex.test(form.lessonImage)) {
            newErrors.lessonImage = "Please enter a valid image URL.";
        }

        if (!form.estimatedTime || isNaN(form.estimatedTime)) {
            newErrors.estimatedTime = "Estimated time must be a number.";
        }

        if (!form.level) {
            newErrors.level = "Please select a level.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        await addLessons(form);
        alert("Lesson added successfully!");
        navigate("/se192240/all-lessons");
    };

    return (
        <Container className="mt-4" style={{ maxWidth: "600px" }}>
            <h2>Add Lesson</h2>
            <Form onSubmit={handleSubmit}>

                {/* Lesson title */}
                <Form.Group className="mb-3">
                    <Form.Label>Lesson Title</Form.Label>
                    <Form.Control
                        type="text"
                        value={form.lessonTitle}
                        onChange={(e) => setForm({ ...form, lessonTitle: e.target.value })}
                        isInvalid={!!errors.lessonTitle}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errors.lessonTitle}
                    </Form.Control.Feedback>
                </Form.Group>

                {/* Image URL */}
                <Form.Group className="mb-3">
                    <Form.Label>Lesson Image URL</Form.Label>
                    <Form.Control
                        type="text"
                        value={form.lessonImage}
                        onChange={(e) => setForm({ ...form, lessonImage: e.target.value })}
                        isInvalid={!!errors.lessonImage}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errors.lessonImage}
                    </Form.Control.Feedback>
                </Form.Group>

                {/* Estimated Time */}
                <Form.Group className="mb-3">
                    <Form.Label>Estimated Time (minutes)</Form.Label>
                    <Form.Control
                        type="text"
                        value={form.estimatedTime}
                        onChange={(e) => setForm({ ...form, estimatedTime: e.target.value })}
                        isInvalid={!!errors.estimatedTime}
                    />
                    <Form.Control.Feedback type="invalid">
                        {errors.estimatedTime}
                    </Form.Control.Feedback>
                </Form.Group>

                {/* Level */}
                <Form.Group className="mb-3">
                    <Form.Label>Level</Form.Label>
                    <Form.Select
                        value={form.level}
                        onChange={(e) => setForm({ ...form, level: e.target.value })}
                    >
                        <option value="N1">N1</option>
                        <option value="N2">N2</option>
                        <option value="N3">N3</option>
                        <option value="N4">N4</option>
                        <option value="N5">N5</option>
                    </Form.Select>
                </Form.Group>

                {/* Completed Switch */}
                <Form.Check
                    type="switch"
                    label="Is Completed?"
                    checked={form.isCompleted}
                    onChange={(e) => setForm({ ...form, isCompleted: e.target.checked })}
                />

                <Button type="submit" className="mt-3" variant="primary">
                    Add Lesson
                </Button>
            </Form>
        </Container>
    );
};

export default AddLessonPage;
