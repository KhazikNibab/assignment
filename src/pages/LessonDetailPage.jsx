import React from "react";
import { useParams } from "react-router-dom";

const LessonDetailPage = () => {
  const { id } = useParams();
  return <div>LessonDetailPage {id}</div>;
};

export default LessonDetailPage;
