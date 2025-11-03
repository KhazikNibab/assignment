import { useEffect, useState } from "react";
import { Table, Button, Container, Modal, Form, Toast, ToastContainer } from "react-bootstrap";
import { deleteLesson, getAllLessons, updateLesson } from "../api/Api";
import { useNavigate } from "react-router-dom";

const AllLessonsPage = () => {
  const [lesson, setLesson] = useState([]);
  const [modal, setModal] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [showToast, setShowToast] = useState(false);

  const navigate = useNavigate();

  const [currentLesson, setCurrentLesson] = useState({
    id: "",
    lessonTitle: "",
    level: "",
    estimatedTime: "",
  });

  useEffect(() => {
    loadLesson();
  }, []);

  const loadLesson = () => {
    getAllLessons().then((data) => {
      if (data) {
        const sorted = [...data].sort((a, b) => String(b.id).localeCompare(String(a.id)));
        setLesson(sorted);
      }
    });
  };

  const handleShow = (lesson) => {
    setCurrentLesson(lesson);
    setModal(true);
  };

  const handleClose = () => setModal(false);

  const handleSave = async () => {
    await updateLesson(currentLesson.id, {
      lessonTitle: currentLesson.lessonTitle,
      level: currentLesson.level,
      estimatedTime: currentLesson.estimatedTime,
    });
    loadLesson();
    setModal(false);
  };

  // ✅ Open confirm delete modal
  const confirmDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  // ✅ Delete after confirmation
  const handleConfirmDelete = async () => {
    await deleteLesson(deleteId);
    loadLesson();
    setShowConfirm(false);
    setShowToast(true);
  };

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
              <td
                style={{ color: "blue", cursor: "pointer" }}
                onClick={() => navigate(`/se192240/lessons/${lesson.id}`)}
              >
                {lesson.lessonTitle}
              </td>
              <td>{lesson.level}</td>
              <td>{lesson.estimatedTime}</td>
              <td>
                <Button variant="warning" size="sm" className="me-2" onClick={() => handleShow(lesson)}>
                  edit
                </Button>
                <Button variant="danger" size="sm" onClick={() => confirmDelete(lesson.id)}>
                  delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* ✅ Edit Modal */}
      <Modal show={modal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Lesson</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Lesson Title</Form.Label>
              <Form.Control
                type="text"
                value={currentLesson.lessonTitle}
                onChange={(e) =>
                  setCurrentLesson({ ...currentLesson, lessonTitle: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Level</Form.Label>
              <Form.Control
                type="text"
                value={currentLesson.level}
                onChange={(e) =>
                  setCurrentLesson({ ...currentLesson, level: e.target.value })
                }
              />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Estimated Time</Form.Label>
              <Form.Control
                type="text"
                value={currentLesson.estimatedTime}
                onChange={(e) =>
                  setCurrentLesson({ ...currentLesson, estimatedTime: e.target.value })
                }
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>Save Changes</Button>
        </Modal.Footer>
      </Modal>

      {/* ✅ Confirm Delete Modal */}
      <Modal show={showConfirm} onHide={() => setShowConfirm(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to delete this lesson? This action cannot be undone.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirm(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleConfirmDelete}>
            Yes, Delete
          </Button>
        </Modal.Footer>
      </Modal>

      {/* ✅ Toast Notification */}
      <ToastContainer position="top-end" className="p-3">
        <Toast onClose={() => setShowToast(false)} show={showToast} delay={2500} autohide>
          <Toast.Header>
            <strong className="me-auto">Deleted</strong>
          </Toast.Header>
          <Toast.Body>Lesson deleted successfully ✅</Toast.Body>
        </Toast>
      </ToastContainer>
    </>
  );
};

export default AllLessonsPage;
