import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useSearchParams } from 'react-router';

function Preferences() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Get the selected season from the URL
  const season = searchParams.get('season');

  const [people, setPeople] = useState('2');
  const [activity, setActivity] = useState('Touring');
  const [budget, setBudget] = useState('10000-20000');

  async function handleSubmit(e) {
    e.preventDefault();

    const userId = localStorage.getItem('userId');

    if (!userId) {
      alert('Please login or sign up first!');
      navigate('/login');
      return;
    }

    try {
      const preferenceData = {
        userId: Number(userId),
        people: Number(people),
        activity: activity,
        budget: budget,
        season: season
      };

      const existing = await axios.get(
        'http://localhost:5000/preferences',
        {
          params: { userId: Number(userId) }
        }
      );

      if (existing.data.length > 0) {
        await axios.patch(
          `http://localhost:5000/preferences/${existing.data[0].id}`,
          preferenceData
        );
      } else {
        await axios.post(
          'http://localhost:5000/preferences',
          preferenceData
        );
      }

      alert('Preferences saved successfully!');

      // Navigate to the selected season's destinations
      if (season) {
        navigate(`/${season.toLowerCase()}`);
      } else {
        alert('Please select a season first!');
        navigate('/');
      }

    } catch (error) {
      console.log('Error:', error);
      alert('Unable to save preferences. Check whether JSON Server is running.');
    }
  }

  return (
    <div className="form-container">

      <h1>Travel Preferences</h1>

      <p>
        Selected Season: {season ? season.toUpperCase() : 'Not selected'}
      </p>

      <p>Tell us about your dream journey!</p>

      <form onSubmit={handleSubmit}>

        <label>How many people are travelling?</label>

        <input
          type="number"
          min="1"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
          required
        />

        <label>What type of journey do you prefer?</label>

        <select
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
        >
          <option value="Touring">Sightseeing / Touring</option>
          <option value="Hiking">Hiking / Trekking</option>
          <option value="Camping">Camping</option>
          <option value="Spiritual">Spiritual Journey</option>
        </select>

        <label>What is your budget per person?</label>

        <select
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        >
          <option value="0-5000">Below ₹5,000</option>
          <option value="5000-10000">₹5,000 - ₹10,000</option>
          <option value="10000-20000">₹10,000 - ₹20,000</option>
          <option value="20000-50000">₹20,000 - ₹50,000</option>
          <option value="50000-100000">Above ₹50,000</option>
        </select>

        <button type="submit">
          Submit Preferences
        </button>

      </form>

    </div>
  );
}

export default Preferences;