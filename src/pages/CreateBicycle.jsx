import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { bicycleService } from "../services/bicycleService";
import Navbar from "../components/Navbar/Navbar";
import "../styles/create-bicycle.css";

export default function CreateBicycle() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Bicycle name is required");
      return;
    }

    setSubmitting(true);
    try {
      console.log("Sending bicycle data:", { name, description });
      await bicycleService.create({ name, description });
      navigate("/board");
    } catch (err) {
      console.error("Full error object:", err);
      console.error("Error response:", err.response);
      console.error("Error status:", err.response?.status);
      console.error("Error data:", err.response?.data);
      const errorMsg = err.response?.data?.error || err.response?.data?.message || err.message || "Failed to create bicycle. Please try again.";
      setError(errorMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="create-container">
        <div className="create-form-wrapper">
          <div className="create-header">
            <button className="btn-back" onClick={() => navigate("/board")}>
              ← Back to Board
            </button>
            <h1>Create New Bicycle</h1>
            <p className="create-subtitle">
              Fill in the details below. The bicycle will automatically include three sub-items: Body, Wheel, and Handle ,Full Assembled.
            </p>
          </div>

          <form onSubmit={onSubmit} className="create-form">
            <div className="form-group">
              <label htmlFor="name">Bicycle Name *</label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Mountain Bike Pro"
                required
                className="form-input"
              />
              <small>Enter a unique name for this bicycle</small>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description (Optional)</label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add any additional details about this bicycle..."
                rows="5"
                className="form-textarea"
              />
              <small>Provide additional information about the bicycle</small>
            </div>

            <div className="info-box">
              <h3>🔧 Auto-Generated Sub-Items</h3>
              <p>When you create this bicycle, the following sub-items will be automatically added:</p>
              <ul className="sub-items-list">
                <li>
                  <strong>Body</strong> - The frame structure of the bicycle
                </li>
                <li>
                  <strong>Wheel</strong> - The wheels for movement
                </li>
                <li>
                  <strong>Handle</strong> - The handlebars for control
                </li>
                <li>
                  <strong>Assembled</strong> - Full Assembled 
                </li>
              </ul>
              <p className="info-note">
                Each sub-item will start in the <strong>Procurement</strong> stage and can be moved through the workflow.
              </p>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="form-actions">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate("/board")}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary-submit"
              >
                {submitting ? "Creating..." : "Create Bicycle"}
              </button>
            </div>
          </form>
        </div>

        <div className="create-sidebar">
          <div className="sidebar-card">
            <h3>📋 Workflow Overview</h3>
            <p>
              Each bicycle consists of three fixed sub-items that move through three stages:
            </p>
            <div className="workflow-steps">
              <div className="step">
                <div className="step-number">1</div>
                <h4>Procurement</h4>
                <p>Part sourced</p>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <h4>Assembly</h4>
                <p>Part assembled</p>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <h4>Assembly</h4>
                <p>Full Assembled</p>
              </div>
              <div className="step">
                <div className="step-number">4</div>
                <h4>Done</h4>
                <p>Complete</p>
              </div>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>✨ Tips</h3>
            <ul className="tips-list">
              <li>Use descriptive names for bicycles</li>
              <li>Monitor progress on the board</li>
              <li>Update quantities as needed</li>
              <li>Move items through stages sequentially</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
