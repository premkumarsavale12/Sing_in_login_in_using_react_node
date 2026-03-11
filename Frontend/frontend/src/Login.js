import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", user);
      alert(res.data.message);
    } catch (err) {
      alert("Error logging in");
    }
  }

  return (
    <div className="auth-card">
      <h2>Welcome Back</h2>
      <p className="subtitle">Sign in to your account</p>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Email Address</label>
          <input 
            name="email" 
            type="email"
            placeholder="example@mail.com" 
            onChange={handleChange} 
            required
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input 
            name="password" 
            type="password" 
            placeholder="••••••••" 
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Sign In</button>
      </form>
    </div>
  )
}

export default Login;