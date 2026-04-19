import React from "react";

function Profile({ isOpen, onClose }) {

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div style={styles.overlay} onClick={onClose}></div>
      )}

      {/* Sidebar */}
      <div
        style={{
          ...styles.sidebar,
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
        }}
      >
        <h2>Profile</h2>
        <p style={styles.item}>My Account</p>
        <p style={styles.item}>Orders</p>
        <p style={styles.item}>Settings</p>

        <button style={styles.button} onClick={onClose}>
          Close
        </button>
      </div>
    </>
  );
}

export default Profile;

const styles = {
 sidebar: {
  position: "fixed",
  top: 0,
  right: 0,
  width: "300px",
  height: "100vh",
  backgroundColor: "#fff",
  boxShadow: "-2px 0 10px rgba(0,0,0,0.3)",
  padding: "20px",
  transition: "transform 0.3s ease-in-out",
  zIndex: 1000,
  overflowY: "auto"
},
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.4)",
    zIndex: 999,
  },
  item: {
    margin: "15px 0",
    cursor: "pointer"
  },
  button: {
    marginTop: 20,
    padding: 10,
    cursor: "pointer"
  }
};