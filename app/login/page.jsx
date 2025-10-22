"use client";
import { useState } from "react";
import "../css/register_.css";
import { useRouter } from "next/navigation";

const LoginPage = () => {
  const [datas, setDatas] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
const router = useRouter();
  const callLoginApi = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        header: { "Content-Type": "application/json" },
        body: JSON.stringify(datas),
      });
      
            console.log(response);

      const data = await response.json();

      if(response.ok)
      {
        setMsg(data.message )
        // router.push("/DashBoard"); 
        window.location.href = "/DashBoard";

      }
      else
        setMsg(data.message || "❌ Login failed");
        return;
    }
    catch (error) {
      console.error("Error:", error);
      setMsg("⚠️ Server error. Try again later.");
    }
  };

  return (
    <div>
      <form onSubmit={callLoginApi}>
        <h1 style={{ textAlign: "center" }}>LOGIN</h1>

        <label>Email</label>
        <input
          id="email"
          type="email"
          value={datas.email}
          onChange={(e) => setDatas({ ...datas, email: e.target.value })}
          placeholder="Enter your email"
          required
        />

        <label>Password</label>
        <input
          id="pass"
          type="password"
          value={datas.password}
          onChange={(e) => setDatas({ ...datas, password: e.target.value })}
          placeholder="••••••••"
          required
        />
        <br />
        <button type="submit">Login</button>

        {msg && (
          <p
            style={{
              color: msg.includes("✅") ? "green" : "red",
              textAlign: "center",
              marginTop: "10px",
            }}
          >
            {msg}
          </p>
        )}
        <p className="my-text">
    Go to Register {" "}
    <a href="/" className="login-link">
        Register
    </a>
    </p>
      </form>
    
    </div>
  );
};

export default LoginPage;
