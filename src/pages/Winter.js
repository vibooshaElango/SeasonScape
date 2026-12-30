import React from 'react';

function Winter() {
  const places = [
    {
      name: 'Auli',
      state: 'Uttarakhand',
      budget: '₹18,000',
      description: 'Enjoy snow-covered mountains and winter adventures.'
    },
    {
      name: 'Shimla',
      state: 'Himachal Pradesh',
      budget: '₹12,000',
      description: 'Experience beautiful snowy landscapes and mountain views.'
    },
    {
      name: 'Jaipur',
      state: 'Rajasthan',
      budget: '₹8,000',
      description: 'Explore historical forts and beautiful palaces.'
    },
    {
      name: 'Varanasi',
      state: 'Uttar Pradesh',
      budget: '₹7,000',
      description: 'Experience temples and spiritual traditions.'
    }
  ];

  return (
    <div className="page-container">
      <h1>❄️ Winter Destinations</h1>
      <p>Discover wonderful places for your winter holiday.</p>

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

export default Winter;