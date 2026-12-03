import React, { useState } from "react";

const ProfileMenu = () => {
  const [chart, setChart] = useState("ChartIQ");
  const [theme, setTheme] = useState("Default");
  const [instantOrderUpdates, setInstantOrderUpdates] = useState(true);
  const [stickyOrderWindow, setStickyOrderWindow] = useState(false);

  return (
    <div style={styles.container}>
      {/* Header */}
      <h2 style={styles.header}>Profile</h2>

      {/* Top Links */}
      <div style={styles.topLinks}>
        <a href="#" style={styles.topLink}>Apps</a>
        <a href="#" style={styles.topLink}>Password & Security</a>
      </div>

      {/* Profile Info */}
      <div style={styles.profileInfo}>
        <img
          src="https://developers.kite.trade/static/images/app-icons/supportportal.png"
          alt="Profile"
          style={styles.avatar}
        />
        <div>
          <h3 style={styles.userName}>Demo User</h3>
          <a href="#" style={styles.changePhoto}>Change photo</a>
        </div>
      </div>

      {/* Account & Bank Sections */}
      <div style={styles.sections}>
        {/* Account */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <h4>Account</h4>
            <a href="#" style={styles.manageLink}>Manage</a>
          </div>
          <div style={styles.infoRow}><span>Support code</span><a href="#" style={styles.infoLink}>View</a></div>
          <div style={styles.infoRow}><span>E-mail</span><span>demo@zerodha.com</span></div>
          <div style={styles.infoRow}><span>PAN</span><span>*123C</span></div>
          <div style={styles.infoRow}><span>Phone</span><span>*1234</span></div>
          <div style={styles.infoRow}><span>Demat (BO)</span><a href="#" style={styles.infoLink}>120000000001111</a></div>
          <div style={styles.infoRow}>
            <span>Segments</span>
            <div>
              <a href="#" style={styles.infoLink}>NFO</a>,{" "}
              <a href="#" style={styles.infoLink}>MF</a>,{" "}
              <a href="#" style={styles.infoLink}>CDS</a>,{" "}
              <a href="#" style={styles.infoLink}>MCX</a>,{" "}
              <a href="#" style={styles.infoLink}>BSE</a>,{" "}
              <a href="#" style={styles.infoLink}>NSE</a>
            </div>
          </div>
          <div style={styles.infoRow}><span>Demat authorisation</span><a href="#" style={styles.infoLink}>POA</a></div>
        </div>

        {/* Bank Accounts */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <h4>Bank accounts</h4>
            <a href="#" style={styles.manageLink}>Manage</a>
          </div>
          <div style={styles.infoRow}><span>*1234 ICICI BANK</span></div>
        </div>
      </div>

      {/* Settings */}
      <div style={styles.section}>
        <h3>Settings</h3>

        {/* Chart */}
        <div style={styles.row}>
          <label>Chart</label>
          <div style={styles.options}>
            {["ChartIQ", "TradingView v1.0", "TradingView v2.0"].map((c) => (
              <label key={c}>
                <input
                  type="radio"
                  value={c}
                  checked={chart === c}
                  onChange={() => setChart(c)}
                />
                {c} {c === "TradingView v2.0" && <span style={styles.beta}>BETA</span>}
              </label>
            ))}
          </div>
        </div>

        {/* Theme */}
        <div style={styles.row}>
          <label>Theme</label>
          <div style={styles.options}>
            {["Default", "Dark"].map((t) => (
              <label key={t}>
                <input
                  type="radio"
                  value={t}
                  checked={theme === t}
                  onChange={() => setTheme(t)}
                />
                {t}
              </label>
            ))}
          </div>
        </div>

        {/* Toggles */}
        <div style={styles.row}>
          <label>Instant order updates</label>
          <label style={styles.switch}>
            <input
              type="checkbox"
              checked={instantOrderUpdates}
              onChange={() => setInstantOrderUpdates(!instantOrderUpdates)}
            />
            <span style={styles.slider}></span>
          </label>
        </div>

        <div style={styles.row}>
          <label>Sticky order window</label>
          <label style={styles.switch}>
            <input
              type="checkbox"
              checked={stickyOrderWindow}
              onChange={() => setStickyOrderWindow(!stickyOrderWindow)}
            />
            <span style={styles.slider}></span>
          </label>
        </div>
      </div>

      {/* Sessions */}
      <div style={styles.section}>
        <h3>Sessions</h3>
        <p>• Kite web <span style={styles.clear}>Clear all</span></p>
      </div>
    </div>
  );
};

// Inline styles
const styles = {
  container: {
    fontFamily: "Arial, sans-serif",

    padding: "20px",
    maxWidth: "700px",
    margin: "auto",
color: "#040000",
  },
  header: {
    fontWeight: 400,
    marginBottom: "5px",
  },
  topLinks: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "15px",
    marginBottom: "20px",
  },
  topLink: {
    textDecoration: "none",
    color: "#007bff",
    fontSize: "14px",
  },
  profileInfo: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "30px",
  },
  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    backgroundColor: "#007bff",
  },
  userName: {
    margin: "0 0 5px 0",
  },
  changePhoto: {
    color: "#007bff",
    fontSize: "12px",
    textDecoration: "none",
  },
  sections: {
    display: "flex",
    gap: "40px",
    marginBottom: "30px",
  },
  section: {
    flex: 1,
    marginBottom: "20px",
  },
  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },
  manageLink: {
    fontSize: "14px",
    color: "#007bff",
    textDecoration: "none",
  },
  infoRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
    fontSize: "14px",
  },
  infoLink: {
    color: "#007bff",
    textDecoration: "none",
    fontSize: "14px",
  },
  row: {
    marginBottom: "15px",
  },
  options: {
    display: "flex",
    gap: "15px",
    marginTop: "5px",
  },
  beta: {
    backgroundColor: "green",
    color: "white",
    fontSize: "10px",
    marginLeft: "5px",
    padding: "2px 4px",
    borderRadius: "3px",
  },
  slider: {
    position: "relative",
    display: "inline-block",
    width: "40px",
    height: "20px",
    backgroundColor: "#ccc",
    borderRadius: "34px",
    transition: ".4s",
  },
  switch: {
    display: "inline-block",
    position: "relative",
    marginLeft: "10px",
  },
  clear: {
    color: "#007bff",
    cursor: "pointer",
    marginLeft: "10px",
    fontSize: "14px",
  },
};

export default ProfileMenu;


