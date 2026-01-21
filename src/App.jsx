import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

// Pages
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import NewTask from "./Pages/NewTask";
import TaskView from "./Pages/TaskView";

// Google Client ID
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID";

const App = () => {
  const [tasks, setTasks] = useState({}); // Shared state for tasks

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <BrowserRouter>
        <Routes>
          {/* Auth Pages */}
          <Route path="/" element={<Login />} />
          <Route path="/Register" element={<Register />} />

          {/* Main App Pages */}
          <Route
            path="/NewTask"
            element={<NewTask tasks={tasks} setTasks={setTasks} />}
          />
          <Route
            path="/TaskView"
            element={<TaskView tasks={tasks} />}
          />
        </Routes>
      </BrowserRouter>
    </GoogleOAuthProvider>
  );
};

export default App;
