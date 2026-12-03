import React from "react";
import { Link } from "react-router-dom";

const Button = ({ text, type = "green", to = "#" }) => {
  const styles = {
    padding: "8px 15px",
    borderRadius: "4px",
    textDecoration: "none",
    fontWeight: 500,
    display: "inline-block",
    textAlign: "center",
    backgroundColor: type === "green" ? "#27ae60" : "#3498db",
    color: "#fff",
    marginRight: "10px",
    marginTop: "5px",
  };
  return (
    <Link to={to} style={styles}>
      {text}
    </Link>
  );
};
const Funds = () => {
  const cardStyle = {
    flex: 1,
    border: "1px solid #eee",
    borderRadius: "6px",
    padding: "24px",
    background: "#fff",
  };

  const rowStyle = {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    fontSize: "15px",
    color: "#444",
  };

  const muted = { color: "#888" };

  return (
    <div style={{ fontFamily: "Inter, Arial, sans-serif", padding: "20px" }}>
      {/* ===== TOP ACTION BAR ===== */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: "12px",
          marginBottom: "20px",
        }}
      >
        <span style={{ color: "#777", fontSize: "14px" }}>
          Instant, zero-cost fund transfers with UPI
        </span>

        <button
          style={{
            background: "#4caf50",
            color: "#fff",
            border: "none",
            padding: "10px 16px",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Add funds
        </button>

        <button
          style={{
            background: "#4285f4",
            color: "#fff",
            border: "none",
            padding: "10px 16px",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Withdraw
        </button>
      </div>

      {/* ===== EQUITY + COMMODITY ===== */}
      <div style={{ display: "flex", gap: "24px" }}>
        {/* ================= EQUITY ================= */}
        <div style={cardStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <h3 style={{ margin: 0 }}>🕒 Equity</h3>
            <div style={{ fontSize: "14px", color: "#4285f4" }}>
              ● View statement &nbsp;&nbsp; ℹ Help
            </div>
          </div>

          <div style={rowStyle}>
            <span style={muted}>Available margin</span>
            <span style={{ fontSize: "26px", color: "#4285f4" }}>
              1,00,000.00
            </span>
          </div>

          <div style={rowStyle}>
            <span style={muted}>Used margin</span>
            <span style={{ fontSize: "26px" }}>0.00</span>
          </div>

          <div style={rowStyle}>
            <span style={muted}>Available cash</span>
            <span style={{ fontSize: "26px" }}>1,00,000.00</span>
          </div>
          

          <hr style={{ border: "none", borderTop: "1px solid #eee" }} />
            <div style={rowStyle}>
            <span style={muted}>Opening balance</span>
            <span style={{ fontSize: "26px" }}>1,00,000.00</span>
          </div>
          {[
           
             "Ledger Balance",
            "Payin",
            "Payout",
            "SPAN",
            "Delivery margin",
            "Exposure",
            "Options premium",
            "Collateral (Liquid funds)",
            "Collateral (Equity)",
            "Total Collateral",
          ].map((label, i) => (
            <div key={i} style={rowStyle}>
              <span style={muted}>{label}</span>
              <span>0.00</span>
            </div>
          ))}
        </div>

        {/* ================= COMMODITY ================= */}
        <div style={cardStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <h3 style={{ margin: 0 }}>⭕ Commodity</h3>
            <div style={{ fontSize: "14px", color: "#4285f4" }}>
              ● View statement &nbsp;&nbsp; ℹ Help
            </div>
          </div>

          <div style={rowStyle}>
            <span style={muted}>Available margin</span>
            <span style={{ fontSize: "26px", color: "#4285f4" }}>
              50,000.00
            </span>
          </div>

          <div style={rowStyle}>
            <span style={muted}>Used margin</span>
            <span style={{ fontSize: "26px" }}>0.00</span>
          </div>

          <div style={rowStyle}>
            <span style={muted}>Available cash</span>
            <span style={{ fontSize: "26px" }}>50,000.00</span>
          </div>

          <hr style={{ border: "none", borderTop: "1px solid #eee" }} />
            <div style={rowStyle}>
            <span style={muted}>Opening balance</span>
            <span style={{ fontSize: "26px" }}>50,000.00</span>
          </div>
          {[
            "Payin",
            "Payout",
            "SPAN",
            "Delivery margin",
            "Exposure",
            "Options premium",
          ].map((label, i) => (
            <div key={i} style={rowStyle}>
              <span style={muted}>{label}</span>
              <span>0.00</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Funds;


