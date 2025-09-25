// src/MiniProject3ShowHideText.jsx
import React, { useState } from "react";
import "./MiniProject3ShowHideText.css";

// Reusable component: shows children only if isVisible === true
export function ShowHideText({ isVisible = false, children = "Hello, World!" }) {
  return isVisible && <div className="hello-text">{children}</div>;
}

// Alternative: Ternary pattern
export function ShowHideTextTernary({ isVisible = false, children = "Hello, World!" }) {
  return isVisible ? <div className="hello-text">{children}</div> : null;
}

// Demo component
export default function MiniProject3ShowHideTextDemo() {
  const [visible, setVisible] = useState(true);

  const toggle = () => setVisible((v) => !v);
  const show = () => setVisible(true);
  const hide = () => setVisible(false);

  return (
    <div className="mp3-card">
      <h2>Mini Project 3 — Show / Hide Text</h2>

      {/* Show/Hide Text */}
      <ShowHideText isVisible={visible} />

      {/* Buttons */}
      <div className="mp3-buttons">
        <button onClick={toggle}>Toggle</button>
        <button onClick={show}>Show</button>
        <button onClick={hide}>Hide</button>
      </div>

      <p className="mp3-note">
        This demo uses a boolean state to control visibility.
      </p>
    </div>
  );
}
