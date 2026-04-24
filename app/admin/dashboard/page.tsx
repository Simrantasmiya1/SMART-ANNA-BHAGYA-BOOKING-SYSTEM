"use client";

import { useState } from "react";

export default function AdminDashboard() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [time, setTime] = useState("");
  const [capacity, setCapacity] = useState("");
  const [buffer, setBuffer] = useState("");
  const [created, setCreated] = useState(false);

  const [approved, setApproved] = useState(0);
  const [declined, setDeclined] = useState(0);

  const [requests, setRequests] = useState([
    {
      id: 1,
      name: "Rahul",
      card: "KA12345",
      token: "A12",
      status: "Pending",
    },
    {
      id: 2,
      name: "Ayesha",
      card: "KA67890",
      token: "B09",
      status: "Pending",
    },
    {
      id: 3,
      name: "Ravi",
      card: "KA99887",
      token: "C21",
      status: "Pending",
    },
  ]);

  const [activities, setActivities] = useState<string[]>([
    "System started",
  ]);

  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [waMessage, setWaMessage] = useState("");

  const totalSlots =
    (Number(capacity) || 0) + (Number(buffer) || 0);

  const pendingCount = requests.filter(
    (r) => r.status === "Pending"
  ).length;

  const createSlot = () => {
    if (!startDate || !endDate || !time || !capacity || !buffer) {
      alert("Please fill all fields");
      return;
    }

    const msg = `📢 Dear Citizen,
Ration distribution starts from ${startDate} to ${endDate}

⏰ Time: ${time}
👥 Capacity: ${capacity}
🟡 Buffer Slots: ${buffer}

✅ Please login and book your slot now.`;

    setCreated(true);
    setWaMessage(msg);
    setShowWhatsApp(true);

    setActivities((prev) => [
      `Slot created from ${startDate} to ${endDate}`,
      ...prev,
    ]);

    setTimeout(() => setShowWhatsApp(false), 5000);
  };

  const approveRequest = (id: number, name: string) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: "Approved" }
          : item
      )
    );
    setApproved((prev) => prev + 1);

    setActivities((prev) => [
      `${name} request approved`,
      ...prev,
    ]);
  };

  const declineRequest = (id: number, name: string) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: "Declined" }
          : item
      )
    );
    setDeclined((prev) => prev + 1);

    setActivities((prev) => [
      `${name} request declined`,
      ...prev,
    ]);
  };

  return (
    <div style={page}>
      {/* Header */}
      <div style={header}>
        <div>
          <h1 style={title}>Admin Dashboard</h1>
          <p style={subtitle}>
            Smart Anna Bhagya Control Panel
          </p>
        </div>

        <button
          style={logoutBtn}
          onClick={() => (window.location.href = "/")}
        >
          Logout
        </button>
      </div>

      {/* Top Cards */}
      <div style={grid4}>
        <Card title="Rice Stock" value="500 kg" color="#16a34a" />
        <Card title="Wheat Stock" value="300 kg" color="#2563eb" />
        <Card title="Ragi Stock" value="200 kg" color="#ea580c" />
        <Card
          title="Pending Requests"
          value={String(pendingCount)}
          color="#dc2626"
        />
        <Card
          title="Approved"
          value={String(approved)}
          color="#22c55e"
        />
        <Card
          title="Declined"
          value={String(declined)}
          color="#ef4444"
        />
        <Card
          title="Served Today"
          value="98"
          color="#0891b2"
        />
      </div>

      {/* Create Slot + Summary */}
      <div style={mainGrid}>
        <div style={box}>
          <h2>Create Distribution Slot</h2>
          <p style={muted}>
            Set start date, end date, time, capacity and
            buffer slots
          </p>

          <input
            type="date"
            style={input}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />

          <input
            type="date"
            style={input}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />

          <input
            type="time"
            style={input}
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <input
            type="number"
            placeholder="Daily Capacity"
            style={input}
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
          />

          <input
            type="number"
            placeholder="Buffer Slots"
            style={input}
            value={buffer}
            onChange={(e) => setBuffer(e.target.value)}
          />

          <button
            style={{ ...blueBtn, marginTop: "15px" }}
            onClick={createSlot}
          >
            Create Slot + Notify Users
          </button>
        </div>

        <div style={box}>
          <h2>Live Summary</h2>

          <p>Normal Capacity: {capacity || 0}</p>
          <p>Buffer Slots: {buffer || 0}</p>
          <p>Total Slots: {totalSlots}</p>
          <p>
            Status:{" "}
            <b style={{ color: "#22c55e" }}>
              {created ? "Active" : "Waiting"}
            </b>
          </p>

          <div style={progressOuter}>
            <div style={progressInner}>
              {created
                ? "Distribution Ready"
                : "Not Created"}
            </div>
          </div>
        </div>
      </div>

      {/* Requests */}
      <div style={{ ...box, marginTop: "25px" }}>
        <h2>Pending Requests</h2>

        <table style={table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Ration Card</th>
              <th>Token</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {requests.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.card}</td>
                <td>{item.token}</td>
                <td
                  style={{
                    color:
                      item.status === "Approved"
                        ? "#22c55e"
                        : item.status === "Declined"
                        ? "#ef4444"
                        : "#facc15",
                    fontWeight: "bold",
                  }}
                >
                  {item.status}
                </td>

                <td>
                  {item.status === "Pending" ? (
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        style={greenBtn}
                        onClick={() =>
                          approveRequest(
                            item.id,
                            item.name
                          )
                        }
                      >
                        Approve
                      </button>

                      <button
                        style={redBtn}
                        onClick={() =>
                          declineRequest(
                            item.id,
                            item.name
                          )
                        }
                      >
                        Decline
                      </button>
                    </div>
                  ) : (
                    "-"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Activity */}
      <div style={{ ...box, marginTop: "25px" }}>
        <h2>Recent Activity</h2>

        {activities.map((item, index) => (
          <p key={index}>✓ {item}</p>
        ))}
      </div>

      {/* Footer */}
      <div style={footerBtns}>
        <button style={greenBtn}>Export Excel</button>
        <button style={purpleBtn}>Download PDF</button>
      </div>

      {/* WhatsApp Popup */}
      {showWhatsApp && (
        <div style={popupOverlay}>
          <div style={popupCard}>
            <h2>📱 WhatsApp Notification Sent</h2>
            <p>Sent to all beneficiaries</p>

            <div style={messageBox}>{waMessage}</div>

            <button
              style={closeBtn}
              onClick={() => setShowWhatsApp(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* Card */
function Card({
  title,
  value,
  color,
}: {
  title: string;
  value: string;
  color: string;
}) {
  return (
    <div
      style={{
        background: color,
        padding: "20px",
        borderRadius: "18px",
      }}
    >
      <h3>{title}</h3>
      <h1>{value}</h1>
    </div>
  );
}

/* Styles */
const page = {
  minHeight: "100vh",
  background: "#020c24",
  color: "white",
  padding: "20px",
  fontFamily: "Arial",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const title = { fontSize: "42px", margin: 0 };
const subtitle = { color: "#cbd5e1" };
const muted = { color: "#94a3b8" };

const grid4 = {
  display: "grid",
  gridTemplateColumns:
    "repeat(auto-fit,minmax(180px,1fr))",
  gap: "16px",
  marginTop: "20px",
};

const mainGrid = {
  display: "grid",
  gridTemplateColumns: "2fr 1fr",
  gap: "20px",
  marginTop: "25px",
};

const box = {
  background: "#081229",
  padding: "25px",
  borderRadius: "18px",
};

const input = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "10px",
  border: "1px solid #334155",
  background: "#1e293b",
  color: "white",
};

const table = {
  width: "100%",
  marginTop: "15px",
  borderCollapse: "collapse" as const,
};

const progressOuter = {
  background: "#1e293b",
  borderRadius: "10px",
  marginTop: "20px",
};

const progressInner = {
  background: "#22c55e",
  padding: "10px",
  textAlign: "center" as const,
  borderRadius: "10px",
  fontWeight: "bold",
};

const footerBtns = {
  display: "flex",
  gap: "12px",
  marginTop: "25px",
};

const blueBtn = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "10px",
  cursor: "pointer",
};

const greenBtn = {
  background: "#16a34a",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "10px",
  cursor: "pointer",
};

const redBtn = {
  background: "#ef4444",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "10px",
  cursor: "pointer",
};

const purpleBtn = {
  background: "#7c3aed",
  color: "white",
  border: "none",
  padding: "10px 16px",
  borderRadius: "10px",
};

const logoutBtn = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "12px 18px",
  borderRadius: "10px",
};

const popupOverlay = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const popupCard = {
  background: "#075e54",
  padding: "25px",
  borderRadius: "18px",
  width: "420px",
};

const messageBox = {
  background: "#128c7e",
  padding: "15px",
  borderRadius: "12px",
  marginTop: "10px",
  whiteSpace: "pre-line" as const,
};

const closeBtn = {
  width: "100%",
  marginTop: "15px",
  padding: "12px",
  borderRadius: "10px",
  border: "none",
};