"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();

  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (adminId === "admin" && password === "1234") {
      router.push("/admin/dashboard");
    } else {
      alert("Invalid Login. Use admin / 1234");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#e5e7eb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          width: "420px",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
        }}
      >
        <h1
          style={{
            fontSize: "42px",
            fontWeight: "bold",
            textAlign: "center",
            color: "#111827",
          }}
        >
          Admin Login
        </h1>

        <p
          style={{
            textAlign: "center",
            marginTop: "10px",
            marginBottom: "25px",
            color: "#374151",
            fontSize: "20px",
          }}
        >
          Smart Anna Bhagya Control Panel
        </p>

        <input
          type="text"
          placeholder="Admin ID"
          value={adminId}
          onChange={(e) => setAdminId(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            fontSize: "18px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "1px solid #9ca3af",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            fontSize: "18px",
            marginBottom: "20px",
            borderRadius: "10px",
            border: "1px solid #9ca3af",
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            background: "#2563eb",
            color: "white",
            padding: "14px",
            fontSize: "20px",
            fontWeight: "bold",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Login
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#374151",
            fontSize: "18px",
          }}
        >
          Demo: admin / 1234
        </p>
      </div>
    </div>
  );
}