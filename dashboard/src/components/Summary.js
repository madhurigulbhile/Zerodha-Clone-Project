import React from "react";
import "./Summary.css";

export default function Summary() {
  return (
    <div className="dashboard">
      <h1>Hi,User</h1>
      <div
        style={{
          display: "flex",
          gap: "40px",
          background: "#fff",
          padding: "30px",
          fontFamily: "Inter, Arial, sans-serif",
        }}
      >
        {/* ===== Equity Card ===== */}
        <div style={{ flex: 1 }}>
          {/* Title */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "16px",
              fontWeight: "500",
              marginBottom: "20px",
            }}
          >
            ⏰ <span>Equity</span>
          </div>

          <div style={{ display: "flex", alignItems: "center" }}>
            {/* Left */}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "44px", fontWeight: "400" }}>1L</div>
              <div style={{ color: "#8a8a8a", fontSize: "14px" }}>
                Margin available
              </div>
            </div>

            {/* Divider */}
            <div
              style={{
                width: "1px",
                height: "90px",
                background: "#e6e6e6",
                margin: "0 30px",
              }}
            />

            {/* Right */}
            <div style={{ flex: 1, fontSize: "14px", color: "#666" }}>
              <div style={{ marginBottom: "10px" }}>
                <span style={{ marginRight: "10px" }}>Margins used</span>
                <strong>0</strong>
              </div>

              <div style={{ marginBottom: "10px" }}>
                <span style={{ marginRight: "10px" }}>Opening balance</span>
                <strong>1L</strong>
              </div>

              <div style={{ color: "#2f80ed", cursor: "pointer" }}>
                ● View statement
              </div>
            </div>
          </div>
        </div>

        {/* ===== Commodity Card ===== */}
        <div style={{ flex: 1 }}>
          {/* Title */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "16px",
              fontWeight: "500",
              marginBottom: "20px",
            }}
          >
            💧 <span>Commodity</span>
          </div>

          <div style={{ display: "flex", alignItems: "center" }}>
            {/* Left */}
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "44px", fontWeight: "400" }}>50k</div>
              <div style={{ color: "#8a8a8a", fontSize: "14px" }}>
                Margin available
              </div>
            </div>

            {/* Divider */}
            <div
              style={{
                width: "1px",
                height: "90px",
                background: "#e6e6e6",
                margin: "0 30px",
              }}
            />

            {/* Right */}
            <div style={{ flex: 1, fontSize: "14px", color: "#666" }}>
              <div style={{ marginBottom: "10px" }}>
                <span style={{ marginRight: "10px" }}>Margins used</span>
                <strong>0</strong>
              </div>

              <div style={{ marginBottom: "10px" }}>
                <span style={{ marginRight: "10px" }}>Opening balance</span>
                <strong>50k</strong>
              </div>

              <div style={{ color: "#2f80ed", cursor: "pointer" }}>
                ● View statement
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Holdings */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "30px",
          fontFamily: "Inter, Arial, sans-serif",
          background: "#fff",
        }}
      >
        {/* ===== LEFT CONTENT ===== */}
        <div style={{ flex: 1 }}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "16px",
              marginBottom: "20px",
            }}
          >
            💼 <strong>Holdings (17)</strong>
          </div>

          {/* P&L */}
          <div style={{ marginBottom: "20px" }}>
            <div
              style={{
                fontSize: "44px",
                fontWeight: "400",
                color: "#2ecc71",
              }}
            >
              2.24k
              <span style={{ fontSize: "14px", marginLeft: "10px" }}>
                +16.90%
              </span>
            </div>
            <div style={{ color: "#888", fontSize: "14px" }}>P&amp;L</div>
          </div>

          {/* Values */}
          <div
            style={{
              display: "flex",
              gap: "40px",
              marginBottom: "20px",
              color: "#666",
              fontSize: "14px",
            }}
          >
            <div>
              <div>Current value</div>
              <strong style={{ color: "#000" }}>15.46k</strong>
            </div>
            <div>
              <div>Investment</div>
              <strong style={{ color: "#000" }}>13.23k</strong>
            </div>
          </div>

          {/* Color Bar */}
          <div
            style={{
              display: "flex",
              height: "40px",
              marginBottom: "15px",
              overflow: "hidden",
              borderRadius: "4px",
            }}
          >
            <div style={{ flex: 3, background: "#4c6ef5" }} />
            <div style={{ flex: 2, background: "#00b0ff" }} />
            <div style={{ flex: 1.5, background: "#2196f3" }} />
            <div style={{ flex: 1.5, background: "#9c27b0" }} />
            <div style={{ flex: 2, background: "#3f51b5" }} />
            <div style={{ flex: 1, background: "#00bcd4" }} />
            <div style={{ flex: 1, background: "#009688" }} />
            <div style={{ flex: 1, background: "#8bc34a" }} />
            <div style={{ flex: 0.5, background: "#ffeb3b" }} />
            <div style={{ flex: 0.5, background: "#ffc107" }} />
          </div>

          {/* Footer */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "14px",
              color: "#666",
            }}
          >
            <strong style={{ color: "#000" }}>₹15,463.77</strong>

            <div style={{ display: "flex", gap: "15px" }}>
              <label>
                <input type="radio" defaultChecked /> Current value
              </label>
              <label>
                <input type="radio" /> Investment value
              </label>
              <label>
                <input type="radio" /> P&amp;L
              </label>
            </div>
          </div>
        </div>

        {/* ===== RIGHT BANNER ===== */}
        <div
          style={{
            width: "260px",
            marginLeft: "40px",
            background: "#f7f7f7",
            padding: "20px",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <img
            src="image.png"
            alt="invite"
            style={{
              width: "100%",
              maxWidth: "500px",
              height: "auto",
              objectFit: "contain",
              display: "block",
              margin: "0 auto",
            }}
          />


        </div>
      </div>
      {/* Market + Positions */}
      <div
        style={{
          display: "flex",
          gap: "40px",
          padding: "30px",
          fontFamily: "Inter, Arial, sans-serif",
          background: "#fff",
        }}
      >
        {/* ================= LEFT : MARKET OVERVIEW ================= */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "16px",
              marginBottom: "20px",
            }}
          >
            📈 <strong>Market overview</strong>
          </div>

          {/* Legend */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "13px",
              color: "#555",
              marginBottom: "10px",
            }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                background: "#4c7ef3",
                display: "inline-block",
              }}
            ></span>
            NIFTY 50
          </div>

          {/* Chart Placeholder */}
          <div
            style={{
              height: "220px",
              borderBottom: "1px solid #eee",
              position: "relative",
            }}
          >
            {/* fake line */}
            <svg width="100%" height="100%">
              <polyline
                points="0,160 40,120 80,150 120,90 160,110 200,60 240,70 280,40 320,60 360,100 400,80"
                fill="none"
                stroke="#4c7ef3"
                strokeWidth="3"
              />
            </svg>
          </div>

          {/* Dates */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "12px",
              color: "#aaa",
              marginTop: "8px",
            }}
          >
            <span>Jul 22</span>
            <span>Oct 22</span>
            <span>Jan 23</span>
            <span>Apr 23</span>
          </div>
        </div>

        {/* ================= RIGHT : POSITIONS ================= */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "16px",
              marginBottom: "20px",
            }}
          >
            📄 <strong>Positions (8)</strong>
          </div>

          {[
            { name: "USDINR 23JUN FUT (NRML)", value: 90, color: "#ff7043" },
            { name: "11th 23MAY 18700 CE (NRML)", value: 70, color: "#ff7043" },
            { name: "USDINR 23MAY FUT (NRML)", value: 65, color: "#ff7043" },
            { name: "11th 23MAY 18750 CE (NRML)", value: 50, color: "#ff7043" },
            { name: "11th 23MAY 17300 PE (MIS)", value: 45, color: "#ff7043" },
            { name: "IDFCFIRSTB (CNC)", value: 10, color: "#ff7043" },
            { name: "GOLDPETAL 23MAY FUT (NRML)", value: 30, color: "#4c7ef3" },
            { name: "11th 23MAY 18650 CE (NRML)", value: 75, color: "#4c7ef3" },
          ].map((item, i) => (
            <div key={i} style={{ marginBottom: "14px" }}>
              <div
                style={{
                  fontSize: "13px",
                  color: "#777",
                  marginBottom: "6px",
                }}
              >
                {item.name}
              </div>
              <div
                style={{
                  height: "10px",
                  background: "#f0f0f0",
                  borderRadius: "6px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${item.value}%`,
                    height: "100%",
                    background: item.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

