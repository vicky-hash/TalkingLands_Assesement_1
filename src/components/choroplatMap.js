import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Polygon, Popup } from 'react-leaflet';
import L from 'leaflet';
import data from '../utils/mapDate2'

const getColor = (density) => {
    return density > 1000 ? '#800026' :
        density > 500 ? '#BD0026' :
            density > 200 ? '#E31A1C' :
                density > 100 ? '#FC4E2A' :
                    density > 50 ? '#FD8D3C' :
                        density > 20 ? '#FEB24C' :
                            density > 10 ? '#FED976' :
                                '#FFEDA0';
};

const ChoroplethMap = () => {
    const [geoData, setGeoData] = useState(null);

    useEffect(() => {
        setGeoData(data)
    }, []);

    const renderPolygons = () => {
        if (!geoData) return null;

        return geoData.features.map((feature, index) => {
            const coordinates = feature.geometry.coordinates[0].map(([lng, lat]) => [lat, lng]);
            const density = feature.properties.density;

            return (
                <Polygon
                    key={index}
                    pathOptions={{
                        color: '#333',
                        weight: 1,
                        fillColor: getColor(density),
                        fillOpacity: 0.7
                    }}
                    positions={coordinates}
                >
                    <Popup>
                        <strong>{feature.properties.name}</strong><br />
                        Density: {density} people / sq. mi.
                    </Popup>
                </Polygon>
            );
        });
    };

    return (
        <MapContainer center={[37.8, -96]} zoom={4} style={{ height: '600px', width: '100%' }}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
            />
            {renderPolygons()}
        </MapContainer>
    );
};

export default ChoroplethMap;
