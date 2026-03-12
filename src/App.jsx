import './App.css'
import TopSpot from './TopSpot';
import axios from 'axios';
import React, { useState, useEffect } from 'react';

export default function App() {
  const [topspots, setTopspots] = useState([]);

  useEffect(() => {
    axios
      .get('https://ccc.helloworldbox.com/items/top_spots')
      .then(response => response.data.data)
      .then(data => setTopspots(data));
  }, []);

  return (
    <div className="container">
      <div className="card mb-3" id="title-card">
          <h1 className="card-title">San Diego Top Spots</h1>
          <p className="card-text">A list of the top 30 places to see in San Diego, California.</p>
      </div>
      {/* render a single container component and pass the array once */}
      <div>
          <div data-testid="topspots">
            {topspots.map(spot => (
                <TopSpot key={spot.id} spot={spot} />
            ))}
        </div>
      </div>
    </div>
  );
}


