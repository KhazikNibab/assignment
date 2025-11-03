import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAllLessons } from "../api/Api";
import { Container, Card, Badge } from "react-bootstrap";

const LessonDetailPage = () => {
  const { id } = useParams();
  const [lesson, setLesson] = useState(null);

  useEffect(() => {
    getAllLessons().then((data) => {
      if (data) {
        const found = data.find((l) => String(l.id) === String(id));
        setLesson(found);
      }
    });
  }, [id]);

  if (!lesson) return <h3 style={{ textAlign: "center", marginTop: "50px" }}>Loading...</h3>;

  return (
    <Container className="mt-4" style={{ maxWidth: "600px" }}>
      <Card className="shadow-lg p-3 rounded-4">
        <Card.Img
          variant="top"
          src={lesson.lessonImage}
          style={{ height: "280px", objectFit: "cover", borderRadius: "10px" }}
        />

        <Card.Body>
          <h2 className="fw-bold mb-3">{lesson.lessonTitle}</h2>

          <p className="mb-2">
            <strong>Level:</strong> {lesson.level}
          </p>

          <p className="mb-2">
            <strong>Status:</strong> {" "}
            {lesson.isCompleted ? (
              <Badge bg="success">Completed</Badge>
            ) : (
              <Badge bg="warning">Not Completed</Badge>
            )}
          </p>

          <p>
            <strong>Estimated Time:</strong>{" "}
            {Number(lesson.estimatedTime).toLocaleString()} minutes
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default LessonDetailPage;
