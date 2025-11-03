import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { useNavigate } from "react-router-dom";

function Cardex({ lesson }) {
  const navigate = useNavigate();

  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img
        variant="top"
        src={lesson.lessonImage}
        onClick={() => navigate(`/se192240/lessons/${lesson.id}`)}
        style={{ cursor: "pointer" }}
      />
      <Card.Body>
        <Card.Title>{lesson.lessonTitle}</Card.Title>
        <Card.Text>
          <p>level: {lesson.level}</p>
          <p>estimated Time: {lesson.estimatedTime} minute</p>
        </Card.Text>
        <Button variant="primary">Start Lesson</Button>
      </Card.Body>
    </Card>
  );
}

export default Cardex;
