import React from 'react';

function Monsoon() {
  const places = [
    {
      name: 'Coorg',
      state: 'Karnataka',
      budget: '₹9,000',
      description: 'Explore coffee plantations and lush green landscapes.'
    },
    {
      name: 'Cherrapunji',
      state: 'Meghalaya',
      budget: '₹14,000',
      description: 'Discover waterfalls and beautiful natural scenery.'
    },
    {
      name: 'Lonavala',
      state: 'Maharashtra',
      budget: '₹7,000',
      description: 'Enjoy misty hills and scenic viewpoints.'
    },
    {
      name: 'Wayanad',
      state: 'Kerala',
      budget: '₹10,000',
      description: 'Visit forests, waterfalls and green valleys.'
    }
  ];

  return (
    <div className="page-container">
      <h1>🌧️ Monsoon Destinations</h1>
      <p>Experience the beauty of nature during the rainy season.</p>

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

export default Monsoon;