import axios from "axios";

const api = "https://68f9e463ef8b2e621e7de388.mockapi.io/SE192240";

export const getAllLessons = async () => {
  try {
    const res = await axios.get(api);

    return res.data;
  } catch (e) {
    console.log(e.toString());
  }
};

export const getLessonsById = async (id) => {
  try {
    const res = await axios.get(`${api}/${id}`);

    return res.data;
  } catch (e) {
    console.log(e.toString());
  }
};

export const addLessons = async (lesson) => {
  try {
    const res = await axios.post(`${api}`, lesson);

    return res.data;
  } catch (e) {
    console.log(e.toString());
  }
};

export const updateLesson = async (id, lesson) => {
  try {
    const res = await axios.put(`${api}/${id}`, lesson);

    return res.data;
  } catch (e) {
    console.log(e.toString());
  }
};

export const deleteLesson = async (id) => {
  try {
    const res = await axios.delete(`${api}/${id}`);

    return res.data;
  } catch (e) {
    console.log(e.toString());
  }
};
