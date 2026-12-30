import React from 'react';
import { useNavigate } from 'react-router';

function AllDestinations() {

  const navigate = useNavigate();

  const seasons = [
    {
      name: 'Summer',
      icon: '☀️',
      places: ['Ooty', 'Manali', 'Munnar', 'Kodaikanal'],
      description: 'Explore beautiful hill stations and refreshing landscapes.'
    },
    {
      name: 'Winter',
      icon: '❄️',
      places: ['Auli', 'Shimla', 'Jaipur', 'Varanasi'],
      description: 'Discover snowy mountains and historical destinations.'
    },
    {
      name: 'Monsoon',
      icon: '🌧️',
      places: ['Coorg', 'Cherrapunji', 'Lonavala', 'Wayanad'],
      description: 'Experience waterfalls and beautiful green landscapes.'
    },
    {
      name: 'Spring',
      icon: '🌸',
      places: ['Darjeeling', 'Rishikesh', 'Udaipur', 'Shillong'],
      description: 'Enjoy colourful landscapes and pleasant weather.'
    }
  ];

  return (
    <div className="page-container">

      <h1>Explore All Destinations</h1>

      <p>
        Discover beautiful travel destinations across India.
        Choose a season to explore more!
      </p>

      {seasons.map((season) => (

        <section key={season.name} className="all-season-section">

          <h2>{season.icon} {season.name}</h2>

          <p>{season.description}</p>

          <div className="destination-container">

            {season.places.map((place) => (

              <div className="destination-card" key={place}>

                <h3>{place}</h3>

                <p>Explore this beautiful destination in India.</p>

              </div>

            ))}

          </div>

          <button
            onClick={() =>
              navigate(`/preferences?season=${season.name.toLowerCase()}`)
            }
          >
            Plan {season.name} Trip
          </button>

        </section>

      ))}

    </div>
  );
}

export default AllDestinations;