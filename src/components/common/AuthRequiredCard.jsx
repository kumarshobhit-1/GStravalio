import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, LogIn } from 'lucide-react';
import Button from './Button';
import './AuthRequiredCard.css';

const AuthRequiredCard = ({
    title = 'Login Required',
    description = 'Please login to continue.',
    ctaLabel = 'Login to Continue',
    fromPath = '/',
    className = '',
    compact = false,
}) => {
    return (
        <div className={`auth-required-card ${compact ? 'compact' : ''} ${className}`.trim()}>
            <div className="auth-required-icon">
                <Lock size={compact ? 18 : 22} />
            </div>
            <div className="auth-required-content">
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
            <Link to="/login" state={{ from: { pathname: fromPath } }}>
                <Button variant="saffron" size={compact ? 'sm' : 'md'}>
                    <LogIn size={16} style={{ marginRight: '0.4rem' }} />
                    {ctaLabel}
                </Button>
            </Link>
        </div>
    );
};

export default AuthRequiredCard;