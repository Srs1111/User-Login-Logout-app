import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

//Function for Dashboard
function Dashboard() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/dashboard", { withCredentials: true })
      .then((res) => setMessage(res.data.message))
      .catch(() => setMessage("Unauthorized - Please login"));
  }, []);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Dashboard</h1>
      <p className="dashboard-message">{message}</p>
    </div>
  );
}

export default Dashboard;
