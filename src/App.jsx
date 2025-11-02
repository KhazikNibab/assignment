import "./App.css";
import NavBar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage.jsx";
import AllLessonsPage from "./pages/AllLessons.jsx";
import CompletedLessonsPage from "./pages/CompletedLessons.jsx";
import LessonDetailPage from "./pages/LessonDetailPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/se192240/allLessons" element={<AllLessonsPage />} />
        <Route path="/completedLessons" element={<CompletedLessonsPage />} />

        <Route path="/detail/:id" element={<LessonDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
