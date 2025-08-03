export default {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": { "name": "Marker A" },
      "geometry": { "type": "Point", "coordinates": [-77.03653, 38.897676] }
    },
    {
      "type": "Feature",
      "properties": { "name": "Test Polygon" },
      "geometry": {
        "type": "Polygon",
        "coordinates": [
          [
            [-77.04, 38.89],
            [-77.02, 38.89],
            [-77.02, 38.91],
            [-77.04, 38.91],
            [-77.04, 38.89]
          ]
        ]
      }
    }
  ]
}
