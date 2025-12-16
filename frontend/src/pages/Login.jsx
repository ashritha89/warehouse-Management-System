import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await api.login({ email, password });
      localStorage.setItem("wms2_token", res.token);
      localStorage.setItem("wms2_user", JSON.stringify(res.user));
      navigate("/dashboard");
    } catch (err) {
      console.error('Login error', err);
      let msg = err?.body?.message || err.message || 'Login failed';
      if (msg.includes('Cannot connect to backend')) {
        msg = msg + ' — start the backend: `cd backend` then `npm install` and `npm run dev`.';
      }
      setError(msg);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-sm bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold text-center mb-4">Login</h2>

        {error && (
          <div className="text-red-600 text-center mb-3">{error}</div>
        )}

        <form onSubmit={handleLogin} className="space-y-3">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              className="w-full border rounded px-3 py-2"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              className="w-full border rounded px-3 py-2"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded mt-2">Login</button>

          <p className="text-center text-sm mt-2">
            <Link to="/signup" className="text-indigo-600">Create account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
