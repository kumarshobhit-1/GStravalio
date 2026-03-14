import React from 'react';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose }) => {
    const navigate = useNavigate();

    if (!isOpen) return null;

    const handleContinueWithGoogle = () => {
        onClose();
        navigate('/login');
    };

    return (
        <div className="auth-modal-overlay" onClick={onClose}>
            <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
                <div className="auth-modal-header">
                    <button className="auth-close" onClick={onClose}><X size={18} /></button>
                    <h2>Welcome to Gs<span className="text-saffron">Travalio</span></h2>
                    <p>Continue securely with your Google account.</p>
                </div>

                <div className="auth-form">
                    <Button variant="saffron" className="full-width" type="button" onClick={handleContinueWithGoogle}>
                        Continue with Google
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;
