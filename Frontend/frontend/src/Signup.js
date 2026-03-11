import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", user);
      alert(res.data.message);
    } catch (err) {
      alert("Error signing up");
    }
  }

  return (
    <div className="auth-card">
      <h2>Create Account</h2>
      <p className="subtitle">Join our community today</p>

      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label>Full Name</label>
          <input 
            name="name" 
            type="text"
            placeholder="John Doe" 
            onChange={handleChange} 
            required
          />
        </div>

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

        <button type="submit">Sign Up</button>
      </form>
    </div>
  )
}

export default Signup;