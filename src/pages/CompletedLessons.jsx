import { useEffect, useState } from "react";
import { getAllLessons } from "../api/Api";
import { useNavigate } from "react-router-dom";

const CompletedLessonsPage = () => {
  const [lessons, setLessons] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllLessons().then((data) => {
      if (data) {
        const completed = data
          .filter(item => item.isCompleted === true)
          .sort((a, b) => String(b.id).localeCompare(String(a.id)));

        setLessons(completed);
      }
    });
  }, []);

  return (
    <div>
      <h2>Completed Lessons</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {lessons.map((lesson) => (
          <div
            key={lesson.id}
            style={{
              display: "flex",
              padding: "10px",
              border: "1px solid #ddd",
              cursor: "pointer",
              borderRadius: "8px"
            }}
            onClick={() => navigate(`/se192240/lessons/${lesson.id}`)}
          >
            <img
              src={lesson.lessonImage}
              alt={lesson.lessonTitle}
              style={{ width: "100px", height: "70px", marginRight: "10px", objectFit: "cover", borderRadius: "6px" }}
            />

            <div>
              <h5>{lesson.lessonTitle}</h5>
              <p>Level: {lesson.level}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompletedLessonsPage;
