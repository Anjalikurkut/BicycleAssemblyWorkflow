import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { bicycleService } from "../services/bicycleService";
import BicycleCard from "../components/BicycleCard";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar/Navbar";
import "../styles/board.css";

export default function BicycleBoard() {
  const [loading, setLoading] = useState(true);
  const [bicycles, setBicycles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, [navigate]);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await bicycleService.getAll();
      setBicycles(res.data || []);
    } catch (err) {
      console.error("Error loading bicycles:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (bicycleId) => {
    navigate(`/bicycle/${bicycleId}`);
  };

  const handleDelete = async (bicycleId) => {
    if (window.confirm("Are you sure you want to delete this bicycle?")) {
      try {
        await bicycleService.delete(bicycleId);
        loadData();
      } catch (err) {
        console.error("Delete error:", err);
        alert("Failed to delete bicycle");
      }
    }
  };

  if (loading) return <Loader />;

  return (
    <>
      <Navbar />
      <div className="board-container">
        <div className="board-header">
          <h1>🚴 Bicycle Assembly Board</h1>
          <button
            className="btn-primary"
            onClick={() => navigate("/create")}
          >
            + Create Bicycle
          </button>
        </div>

        <div className="list-view">
          <table className="bicycles-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bicycles.map(bike => (
                <tr key={bike.bicycleId}>
                  <td>{bike.bicycleId}</td>
                  <td>{bike.name}</td>
                  <td>
                    <span className={`status-badge status-${bike.status ? bike.status.toLowerCase().replace(/ /g, '') : 'pending'}`}>
                      {bike.status || 'Pending'}
                    </span>
                  </td>
                  <td>{new Date(bike.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="btn-small btn-info"
                      onClick={() => handleViewDetails(bike.bicycleId)}
                    >
                      Details
                    </button>
                    <button
                      className="btn-small btn-danger"
                      onClick={() => handleDelete(bike.bicycleId)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bicycles.length === 0 && (
            <div className="empty-state-full">
              <p>No bicycles yet. Create one to get started!</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
