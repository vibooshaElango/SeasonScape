import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const response = await axios.get(
        'http://localhost:5000/users',
        {
          params: {
            email: email.trim()
          }
        }
      );

      const user = response.data.find(
        (item) => item.password === password
      );

      if (!user) {
        alert('Invalid email or password!');
        return;
      }

      localStorage.setItem('userId', user.id);

      alert(`Welcome ${user.name}!`);

      navigate('/preferences');

    } catch (error) {
      console.log(error);
      alert('Unable to connect to database!');
    }
  }

  return (
    <div className="form-container">

      <h1>Welcome Back!</h1>
      <p>Login to continue your journey.</p>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

      </form>

      <p>
        New user? <Link to="/signup">Sign Up</Link>
      </p>

    </div>
  );
}

export default Login;