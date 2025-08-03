import React from 'react';
import MapViewer from './components/MapView';

function App() {
  return (
    <div className="App">
      <h2>Spatial Map Viewer</h2>
      <MapViewer />
      <h2>Population Density Map</h2>
      <MapViewer />
    </div>
  );
}

export default App;
