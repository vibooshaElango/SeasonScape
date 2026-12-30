import React from 'react';

function Spring() {
  const places = [
    {
      name: 'Darjeeling',
      state: 'West Bengal',
      budget: '₹12,000',
      description: 'Enjoy tea gardens and beautiful mountain views.'
    },
    {
      name: 'Rishikesh',
      state: 'Uttarakhand',
      budget: '₹10,000',
      description: 'Experience adventure, temples and the Ganges.'
    },
    {
      name: 'Udaipur',
      state: 'Rajasthan',
      budget: '₹9,000',
      description: 'Discover beautiful lakes and historical palaces.'
    },
    {
      name: 'Shillong',
      state: 'Meghalaya',
      budget: '₹13,000',
      description: 'Explore green hills and beautiful landscapes.'
    }
  ];

  return (
    <div className="page-container">
      <h1>🌸 Spring Destinations</h1>
      <p>Discover colourful landscapes and pleasant spring weather.</p>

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

export default Spring;
