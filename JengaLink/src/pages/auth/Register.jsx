

import { useState } from "react";

export default function Register({ onRegisterSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    // For now, just log the input and simulate registration
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);

    if (name && email && password) {
      alert("Registration successful!");
      onRegisterSuccess(); // tell App.jsx to switch page
    } else {
      alert("Please fill in all fields");
    }
  };

  return (
    <div>
      <h1>Register</h1>
      <form onSubmit={handleRegister}>
        <div>
          <label>Name:</label><br />
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required
          />
        </div>
        <div>
          <label>Email:</label><br />
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required
          />
        </div>
        <div>
          <label>Password:</label><br />
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required
          />
        </div>
        <button type="submit" style={{ marginTop: "1rem" }}>Register</button>
      </form>
    </div>
  );
}
