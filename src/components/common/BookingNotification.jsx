import React, { useState, useEffect } from 'react';
import './BookingNotification.css';

const cities = ['Delhi', 'Mumbai', 'Goa', 'Jaipur', 'Chandigarh', 'Lucknow', 'Pune', 'Bangalore'];
const vehicles = ['Car', 'Bike', 'Chauffeur'];
const times = ['Just now', '2 minutes ago', '5 minutes ago', '10 minutes ago', '15 minutes ago'];

const BookingNotification = () => {
    const [visible, setVisible] = useState(false);
    const [data, setData] = useState({ city: '', vehicle: '', time: '' });

    const generateRandom = () => {
        const city = cities[Math.floor(Math.random() * cities.length)];
        const vehicle = vehicles[Math.floor(Math.random() * vehicles.length)];
        const time = times[Math.floor(Math.random() * times.length)];
        setData({ city, vehicle, time });
    };

    useEffect(() => {
        const showTimeout = () => {
            generateRandom();
            setVisible(true);

            // Hide after 5 seconds
            setTimeout(() => {
                setVisible(false);
            }, 5000);
        };

        // Show every 8 seconds
        const interval = setInterval(showTimeout, 8000);

        // Initial delay for first appearance
        const initialDelay = setTimeout(showTimeout, 3000);

        return () => {
            clearInterval(interval);
            clearTimeout(initialDelay);
        };
    }, []);

    if (!data.city) return null;

    return (
        <div className={`booking-notification ${visible ? 'show' : ''}`}>
            <div className="notification-content">
                <div className="notification-icon">
                    <span className="dot"></span>
                </div>
                <div className="notification-text">
                    <strong>{data.vehicle} booked</strong> in {data.city}
                    <span className="notification-time">{data.time}</span>
                </div>
            </div>
        </div>
    );
};

export default BookingNotification;
