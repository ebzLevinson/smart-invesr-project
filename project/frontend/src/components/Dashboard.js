import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [investments, setInvestments] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    const fetchInvestments = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/investments", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setInvestments(res.data.investments || []);
      } catch (err) {
        setError("בעיה בשליפת ההשקעות");
      }
    };

    fetchInvestments();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div>
      <h2>Dashboard</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={handleLogout}>Logout</button>

      {investments.length === 0 ? (
        <p>אין השקעות להצגה</p>
      ) : (
        <ul>
          {investments.map((inv) => (
            <li key={inv._id}>
              {inv.title} - {inv.amount}$ <br />
              {new Date(inv.date).toLocaleDateString("he-IL")}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
