import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";
import Header from "../Header/Header";

const Register = () => {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const register = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("/djangoapp/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName,
          firstName,
          lastName,
          email,
          password
        })
      });

      const result = await response.json();

      if (response.ok && result.status === "Authenticated") {
        alert("Registration successful! Please log in.");
        navigate("/login");
      } else {
        alert(result.error || "Registration failed.");
      }
    } catch (error) {
      alert("Could not connect to the server.");
    }
  };

  return (
    <div>
      <Header />
      <div className="register_container">
        <h1 className="header">Register</h1>
        <form onSubmit={register} className="inputs">
          <input className="input_field" placeholder="Username" required
            value={userName} onChange={(e) => setUserName(e.target.value)} />
          <input className="input_field" placeholder="First Name" required
            value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          <input className="input_field" placeholder="Last Name" required
            value={lastName} onChange={(e) => setLastName(e.target.value)} />
          <input className="input_field" type="email" placeholder="Email" required
            value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input_field" type="password" placeholder="Password" required
            value={password} onChange={(e) => setPassword(e.target.value)} />
          <input className="input_field" type="password" placeholder="Confirm Password" required
            value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          <div className="submit_panel">
            <button className="submit" type="submit">Register</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
