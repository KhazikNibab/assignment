import React, { useEffect, useState } from "react";
import { getAllLessons } from "../api/Api";
import Cardex from "../components/Card";
import { Container, Row, Col } from "react-bootstrap";

const HomePage = () => {
  const [lesson, setLesson] = useState([]);

  useEffect(() => {
    getAllLessons().then((data) => {
      if (data) {
        setLesson(data);
      }
    });
  }, []);
  return (
    <>
      <Container className="mt-4">
        {/* mb-4 để có khoảng cách giữa các hàng.*/}
        <h1 className="mb-4">Home</h1>
        <Row>
          {lesson
            .filter((item) => item.isCompleted === false)
            .map((lesson) => (
              // md={3} chia grid 12 cột của bootstrap thành 4 card mỗi dòng (12 / 3 = 4)
              <Col key={lesson.id} md={3} className="mb-4">
                <Cardex lesson={lesson} />
              </Col>
            ))}
        </Row>
      </Container>
    </>
  );
};

export default HomePage;
