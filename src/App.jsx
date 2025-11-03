import "./App.css";
import NavBar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage.jsx";
import AllLessonsPage from "./pages/AllLessons.jsx";
import CompletedLessonsPage from "./pages/CompletedLessons.jsx";
import LessonDetailPage from "./pages/LessonDetailPage.jsx";
import AddLessonPage from "./pages/AddLessonPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/se192240/all-lessons" element={<AllLessonsPage />} />
        <Route path="/se192240/completed-lessons" element={<CompletedLessonsPage />} />

        <Route path="/se192240/lessons/:id" element={<LessonDetailPage />} />
        <Route path="/addLesson" element={<AddLessonPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
