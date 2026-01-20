"use client"

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import customMarkerImage from '../../../public/assets/hero/marker.svg';

const MapComponent = ({ variant }) => {
    useEffect(() => {
        // Fix for default marker icon not showing up
        delete L.Icon.Default.prototype._getIconUrl;

        L.Icon.Default.mergeOptions({
            iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
            iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
            shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
        });
    }, []);

    // Define a custom icon
    const customIcon = L.icon({
        iconUrl: '/assets/hero/marker.svg',
        iconSize: [55, 55],
        iconAnchor: [22, 38],
        popupAnchor: [-3, -76],
    });

    const position = [42.43217494296258, 18.69811564254582];
    const token = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

    const mapboxStyleUrl = `https://api.mapbox.com/styles/v1/itsupporttb/clwklclh400lj01qsdj16cw74/tiles/256/{z}/{x}/{y}@2x?access_token=${token}`;

    const mapClasses = variant === 'horizontal'
        ? "w-full h-[400px]"
        : variant === 'full-height'
            ? "w-full h-full"
            : "w-[336px] lg:w-[420px] h-[250px] md:h-[620px] mx-4 md:mx-0";

    return (
        <MapContainer center={position} zoom={20} className={mapClasses}>
            <TileLayer
                url={mapboxStyleUrl}
                attribution='© <a href="https://www.mapbox.com/about/maps/">Mapbox</a> © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <Marker position={position} icon={customIcon}>
                <Popup>
                    <a href="https://www.google.com/maps/place/House+5/@42.4316002,18.6973291,17z/data=!3m1!4b1!4m6!3m5!1s0x134c31d9fc8a9a5d:0x9ebb2d1643a9cf78!8m2!3d42.4316002!4d18.6973291!16s%2Fg%2F11y5dzkrrl?hl=en&entry=ttu" target="_blank">House 5, Luke Tomanovića, Tivat 85320</a>
                </Popup>
            </Marker>
        </MapContainer>
    );
};

export default MapComponent;