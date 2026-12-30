
import React from 'react';
import { useNavigate } from 'react-router';

function Home() {
  const navigate = useNavigate();

  const seasons = [
    {
      name: 'Summer',
      icon: '☀️',
      description: 'Explore beautiful hill stations.',
      color: 'summer'
    },
    {
      name: 'Winter',
      icon: '❄️',
      description: 'Experience chilly mountains.',
      color: 'winter'
    },
    {
      name: 'Monsoon',
      icon: '🌧️',
      description: 'Discover waterfalls and greenery.',
      color: 'monsoon'
    },
    {
      name: 'Spring',
      icon: '🌸',
      description: 'Enjoy colourful landscapes.',
      color: 'spring'
    }
  ];

  return (
    <div>
      <section className="hero">
        <h1>Explore India, One Season at a Time</h1>

        <p>
          Discover destinations based on your
          favourite season and travel preferences.
        </p>

        <button onClick={() => navigate('/all-destinations')}>
          Plan Your Trip
        </button>
      </section>

      <section className="seasons">
        <h2>Choose Your Favourite Season</h2>

        <div className="season-container">
          {seasons.map((season) => (
            <div
              key={season.name}
              className={`season-card ${season.color}`}
              onClick={() =>
                navigate(
                  `/preferences?season=${season.name.toLowerCase()}`
                )
              }
            >
              <h3>{season.icon} {season.name}</h3>

              <p>{season.description}</p>

              <button>Explore Now</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
