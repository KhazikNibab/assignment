import { useEffect, useState } from "react";
import { Table, Button, Container, Modal, Form } from "react-bootstrap";
import { getAllLessons } from "../api/Api";

const AllLessonsPage = () => {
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
      <h1>All Lessons</h1>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Id</th>
            <th>Lesson Title</th>
            <th>level</th>
            <th>estimated Time</th>
            <th>action</th>
          </tr>
        </thead>
        <tbody>
          {lesson.map((lesson) => (
            <tr key={lesson.id}>
              <td>{lesson.id}</td>
              <td>{lesson.lessonTitle}</td>
              <td>{lesson.level}</td>
              <td>{lesson.estimatedTime}</td>
              <td>
                <Button variant="warning" size="sm" className="me-2">
                  edit
                </Button>
                <Button variant="danger" size="sm">
                  delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};

export default AllLessonsPage;

// import React, { useEffect, useState } from "react";
// import { getAllLessons } from "../api/Api";
// import Cardex from "../components/Card";
// import { Container, Row, Col } from "react-bootstrap";

// const AllLessonsPage = () => {
//   const [lesson, setLesson] = useState([]);

//   useEffect(() => {
//     getAllLessons().then((data) => {
//       if (data) {
//         setLesson(data);
//       }
//     });
//   }, []);
//   return (
//     <>
//       <Container className="mt-4">
//         {/* mb-4 để có khoảng cách giữa các hàng.*/}
//         <h1 className="mb-4">All Lesson</h1>
//         <Row>
//           {lesson.map((lesson) => (
//             // md={3} chia grid 12 cột của bootstrap thành 4 card mỗi dòng (12 / 3 = 4)
//             <Col key={lesson.id} md={3} className="mb-4">
//               <Cardex lesson={lesson} />
//             </Col>
//           ))}
//         </Row>
//       </Container>
//     </>
//   );
// };

// export default AllLessonsPage;
