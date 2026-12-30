
import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  async function handleSignup(e) {
    e.preventDefault();

    try {
      const response = await axios.get(
        'http://localhost:5000/users',
        {
          params: { email }
        }
      );

      if (response.data.length > 0) {
        alert('Email already registered!');
        return;
      }

      const newUser = await axios.post(
        'http://localhost:5000/users',
        {
          name,
          email,
          password
        }
      );

      localStorage.setItem(
        'userId',
        newUser.data.id
      );

      alert('Registration successful!');

      navigate('/preferences');

    } catch (error) {
      alert('Unable to register. Check JSON Server.');
    }
  }

  return (
    <div className="form-container">

      <h1>Create Account</h1>
      <p>Join SeasonScape today!</p>

      <form onSubmit={handleSignup}>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength="6"
          required
        />

        <button type="submit">Sign Up</button>

      </form>

      <p>
        Already have an account? <Link to="/login">Login</Link>
      </p>

    </div>
  );
}

export default Signup;
