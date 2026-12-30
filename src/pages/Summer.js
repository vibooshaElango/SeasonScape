import React from 'react';

function Summer() {
  const places = [
    {
      name: 'Ooty',
      state: 'Tamil Nadu',
      budget: '₹7,000',
      description: 'Enjoy beautiful gardens, lakes and pleasant weather.'
    },
    {
      name: 'Manali',
      state: 'Himachal Pradesh',
      budget: '₹15,000',
      description: 'Explore mountains, valleys and adventure activities.'
    },
    {
      name: 'Munnar',
      state: 'Kerala',
      budget: '₹9,000',
      description: 'Experience tea plantations and scenic mountain views.'
    },
    {
      name: 'Kodaikanal',
      state: 'Tamil Nadu',
      budget: '₹8,000',
      description: 'Visit beautiful lakes, forests and viewpoints.'
    }
  ];

  return (
    <div className="page-container">
      <h1>☀️ Summer Destinations</h1>
      <p>Explore refreshing destinations for your summer vacation.</p>

      <div className="destination-container">
        {places.map((place) => (
          <div className="destination-card" key={place.name}>
            <h3>{place.name}</h3>
            <p><strong>State:</strong> {place.state}</p>
            <p>{place.description}</p>
            <p><strong>Estimated Budget:</strong> {place.budget}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Summer;