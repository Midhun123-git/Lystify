import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './index.css'

import Register from "./Pages/Register";
import Login from "./Pages/Login";
import NewTask from "./Pages/NewTask";
import Header from "./Components/Header";
import RepeatSelecter from "./Components/RepeatSelecter";
import TaskView from "./Pages/TaskView";

const Main = () => {
  const [tasks, setTasks] = useState({}); // 🔑 shared tasks

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/Login" element={<Login />} />

        <Route path="/NewTask" element={<NewTask tasks={tasks} setTasks={setTasks} />} />
        <Route path="/TaskView" element={<TaskView tasks={tasks} setTasks={setTasks} />} />

        {/* Only for internal usage */}
        <Route path="/Header" element={<Header />} />
        <Route path="/RepeatSelecter" element={<RepeatSelecter />} />
      </Routes>
    </BrowserRouter>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);
