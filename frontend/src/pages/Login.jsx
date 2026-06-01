import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const loginUser = async () => {
    try {
      // ✅ Validation
      if (!form.email || !form.password) {
        return alert("Please fill all fields");
      }

      console.log("LOGIN REQUEST:", form);

      const res = await API.post("/auth/login", form);

      console.log("LOGIN RESPONSE:", res.data);

      // 🔴 IMPORTANT CHECK
      if (!res.data || !res.data.token) {
        alert("Token not received from backend");
        return;
      }

      // ✅ Save token
      localStorage.setItem("token", res.data.token);

      console.log("TOKEN SAVED:", localStorage.getItem("token"));

      alert("Login Successful");

      navigate("/dashboard");
    } catch (err) {
      console.log("Login Error:", err);

      alert(
        err.response?.data?.message ||
        "Login failed. Check backend or credentials"
      );
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <br /><br />

      <button onClick={loginUser}>
        Login
      </button>
    </div>
  );
}

export default Login;