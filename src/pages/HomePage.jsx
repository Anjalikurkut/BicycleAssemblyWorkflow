import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import "../styles/home.css";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="home-container">
        <div className="hero-section">
          <h1>🚴 Bicycle Assembly Workflow</h1>
          <p className="hero-subtitle">
            Manage your bicycle assembly with precision. Track each component from
            procurement through completion.
          </p>

          <div className="hero-buttons">
            <button 
              className="btn-hero btn-hero-primary"
              onClick={() => navigate("/board")}
            >
              Go to Board
            </button>
            <button 
              className="btn-hero btn-hero-secondary"
              onClick={() => navigate("/create")}
            >
              Create New Bicycle
            </button>
          </div>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Board</h3>
            <p>Visualize bicycle assembly progress with an interactive board.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔧</div>
            <h3>Sub-Items Management</h3>
            <p>Manage Body, Wheel, and Handle through Procurement → Assembly → Done stages.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Progress Tracking</h3>
            <p>Monitor overall bicycle completion status with real-time progress indicators.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Quantity Control</h3>
            <p>Update quantities for each sub-item as needed throughout the workflow.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3>Workflow Management</h3>
            <p>Move items sequentially through stages with validation and status updates.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>List View</h3>
            <p>Switch between Kanban and List views for different perspectives on your work.</p>
          </div>
        </div>

        <div className="workflow-section">
          <h2>How It Works</h2>
          <div className="steps-container">
            <div className="step-item">
              <div className="step-number">1</div>
              <h3>Create Bicycle</h3>
              <p>Create a new bicycle with a name and description. Three sub-items (Body, Wheel, Handle) are automatically added.</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step-item">
              <div className="step-number">2</div>
              <h3>Track Progress</h3>
              <p>View all bicycles on the board, organized by their overall status (In Progress or Done).</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step-item">
              <div className="step-number">3</div>
              <h3>Manage Items</h3>
              <p>Move each sub-item through the workflow stages and update quantities as needed.</p>
            </div>

            <div className="step-arrow">→</div>

            <div className="step-item">
              <div className="step-number">4</div>
              <h3>Complete Assembly</h3>
              <p>When all sub-items reach Done stage, the bicycle is marked as complete.</p>
            </div>
          </div>
        </div>

        <div className="cta-section">
          <h2>Ready to Get Started?</h2>
          <p>Create your first bicycle and start managing the assembly workflow.</p>
          <button 
            className="btn-cta"
            onClick={() => navigate("/create")}
          >
            Create First Bicycle
          </button>
        </div>
      </div>
    </>
  );
}
