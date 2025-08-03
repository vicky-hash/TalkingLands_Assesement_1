import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polygon } from 'react-leaflet';
import L from 'leaflet';
import data from "../utils/mapData"

const MapViewer = () => {
    const [geoData, setGeoData] = useState(null);

    useEffect(() => {
        setGeoData(data ? data : {})
    }, []);
    const renderFeatures = () => {
        if (!geoData || !geoData.features) return null;

        return geoData.features.map((feature, index) => {
            const { geometry, properties } = feature;

            if (geometry.type === 'Point') {
                const [lng, lat] = geometry.coordinates;
                return (
                    <Marker key={index} position={[lat, lng]}>
                        <Popup>{properties?.name || 'Point Marker'}</Popup>
                    </Marker>
                );
            }

            if (geometry.type === 'Polygon') {
                const coordinates = geometry.coordinates[0].map(([lng, lat]) => [lat, lng]);
                return (
                    <Polygon key={index} positions={coordinates} color="blue">
                        <Popup>{properties?.name || 'Polygon'}</Popup>
                    </Polygon>
                );
            }

            if (geometry.type === 'MultiPolygon') {
                return geometry.coordinates.map((polygon, i) => {
                    const coords = polygon[0].map(([lng, lat]) => [lat, lng]);
                    return (
                        <Polygon key={`${index}-${i}`} positions={coords} color="green">
                            <Popup>{properties?.name || 'MultiPolygon'}</Popup>
                        </Polygon>
                    );
                });
            }

            return null;
        });
    };

    return (
        <MapContainer center={[38.89511, -77.03637]} zoom={11} style={{ height: '600px', width: '100%' }}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
            />
            {renderFeatures()}
        </MapContainer>
    );
};

export default MapViewer;
