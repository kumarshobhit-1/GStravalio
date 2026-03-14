import React from 'react';
import { MessageCircle } from 'lucide-react';
import './WhatsAppWidget.css';

const WhatsAppWidget = () => {
    const phoneNumber = '+919161619059';
    const message = encodeURIComponent('Hi! I need help with vehicle rental on GsTravalio.');
    const waUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    return (
        <div className="whatsapp-widget">
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="whatsapp-btn" aria-label="Chat on WhatsApp">
                <MessageCircle size={26} />
            </a>
            <span className="whatsapp-tooltip">Chat with us!</span>
        </div>
    );
};

export default WhatsAppWidget;
