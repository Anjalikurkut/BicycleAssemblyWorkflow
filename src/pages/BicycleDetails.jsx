import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { bicycleService } from "../services/bicycleService";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar/Navbar";
import "../styles/bicycle-details.css";

export default function BicycleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bicycle, setBicycle] = useState(null);
  const [subItems, setSubItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editQuantity, setEditQuantity] = useState(0);

  useEffect(() => {
    loadBicycleDetails();
  }, [id]);

  const loadBicycleDetails = async () => {
    setLoading(true);
    try {
      const res = await bicycleService.getById(id);
      const bike = res.data;
      setBicycle(bike);
      setSubItems(bike.subItems || []);
    } catch (err) {
      console.error("Error loading bicycle:", err);
      alert("Failed to load bicycle details");
      navigate("/board");
    } finally {
      setLoading(false);
    }
  };

  const handleMoveToNextStage = async (subItemId) => {
    const subItem = subItems.find(s => s.subItemId === subItemId);
    if (!subItem) return;

    const stages = ["Procurement", "Assembly","Assembled","Done"];
    const currentIndex = stages.indexOf(subItem.stage);

    if (currentIndex >= stages.length - 1) {
      alert("This sub-item is already in the Done stage!");
      return;
    }

    const nextStage = stages[currentIndex + 1];

    try {
      await bicycleService.updateSubItemStage(subItemId, nextStage);
      loadBicycleDetails();
    } catch (err) {
      console.error("Error updating stage:", err);
      console.error("Error data:", err.response?.data);
      alert(err.response?.data?.error || err.response?.data?.message || "Failed to update sub-item stage");
    }
  };

  const handleUpdateQuantity = async (subItemId) => {
    try {
      await bicycleService.updateSubItemQuantity(subItemId, editQuantity);
      setEditingId(null);
      loadBicycleDetails();
    } catch (err) {
      console.error("Error updating quantity:", err);
      alert("Failed to update quantity");
    }
  };

  const getStageColor = (stage) => {
    switch (stage) {
      case "Procurement":
        return "#ff9800";
      case "Assembly":
        return "#2196f3";
      case "Assembled":
        return "#3f51b5";
      case "Done":
        return "#4caf50";
      default:
        return "#999";
    }
  };

  if (loading) return <Loader />;
  if (!bicycle) return <div className="error-message">Bicycle not found</div>;

  const completedItems = subItems.filter(s => s.stage === "Done").length;
  const overallProgress = (completedItems / subItems.length) * 100;

  return (
    <>
      <Navbar />
      <div className="details-container">
        <button className="btn-back" onClick={() => navigate("/board")}>
          ← Back to Board
        </button>

        <div className="details-header">
          <div className="bicycle-info">
            <h1>{bicycle.name}</h1>
            <p className="bicycle-id">ID: {bicycle.bicycleId}</p>
            <p className="bicycle-date">
              Created: {new Date(bicycle.createdAt).toLocaleDateString()}
            </p>
            <div className="bicycle-status">
              <span className={`status-badge status-${bicycle.status?.toLowerCase()}`}>
                {bicycle.status}
              </span>
            </div>
          </div>

          <div className="progress-section">
            <h3>Overall Progress</h3>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${overallProgress}%` }}
              ></div>
            </div>
            <p className="progress-text">
              {completedItems} / {subItems.length} items completed
            </p>
          </div>
        </div>

        <div className="sub-items-section">
          <h2>Sub-Items Workflow</h2>
          <div className="sub-items-grid">
            {subItems.map((subItem) => (
              <div key={subItem.subItemId} className="sub-item-card">
                <div className="sub-item-header">
                  <h3>{subItem.name}</h3>
                  <span
                    className="stage-badge"
                    style={{ backgroundColor: getStageColor(subItem.stage) }}
                  >
                    {subItem.stage}
                  </span>
                </div>

                <div className="sub-item-body">
                  <div className="item-detail">
                    <label>Quantity:</label>
                    {editingId === subItem.subItemId ? (
                      <div className="quantity-edit">
                        <input
                          type="number"
                          value={editQuantity}
                          onChange={(e) => setEditQuantity(parseInt(e.target.value) || 0)}
                          min="1"
                        />
                        <button
                          className="btn-save"
                          onClick={() => handleUpdateQuantity(subItem.subItemId)}
                        >
                          Save
                        </button>
                        <button
                          className="btn-cancel"
                          onClick={() => setEditingId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="quantity-display">
                        <span className="quantity-value">{subItem.quantity}</span>
                        <button
                          className="btn-edit"
                          onClick={() => {
                            setEditingId(subItem.subItemId);
                            setEditQuantity(subItem.quantity);
                          }}
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="item-detail">
                    <label>Current Stage:</label>
                    <p className="stage-text">{subItem.stage}</p>
                  </div>
                </div>

                <div className="sub-item-footer">
                  <button
                    className={`btn-next-stage ${
                      subItem.stage === "Done" ? "disabled" : ""
                    }`}
                    onClick={() => handleMoveToNextStage(subItem.subItemId)}
                    disabled={subItem.stage === "Done"}
                  >
                    {subItem.stage === "Done"
                      ? "✓ Completed"
                      : "→ Move to Next Stage"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="workflow-guide">
          <h3>Workflow Stages</h3>
          <div className="stages-timeline">
            <div className="stage-step">
              <div className="stage-dot" style={{ backgroundColor: "#ff9800" }}></div>
              <div className="stage-info">
                <h4>Procurement</h4>
                <p>Part has been requested or sourced</p>
              </div>
            </div>
            <div className="stage-arrow">→</div>
            <div className="stage-step">
              <div className="stage-dot" style={{ backgroundColor: "#2196f3" }}></div>
              <div className="stage-info">
                <h4>Assembly</h4>
                <p>Part is ready and being assembled</p>
              </div>
            </div>
             <div className="stage-arrow">→</div>
            <div className="stage-step">
              <div className="stage-dot" style={{ backgroundColor: "#2196f3" }}></div>
              <div className="stage-info">
                <h4>Assembled</h4>
                <p>Part fully assembled</p>
              </div>
            </div>
            <div className="stage-arrow">→</div>
            <div className="stage-step">
              <div className="stage-dot" style={{ backgroundColor: "#4caf50" }}></div>
              <div className="stage-info">
                <h4>Done</h4>
                <p>Assembly is fully completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
