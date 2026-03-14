import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/common/ToastContext';

/**
 * Returns a click handler that gates booking actions behind authentication.
 * If the user is not logged in, prevents the default action,
 * shows an error toast, and redirects to /login.
 */
export const useAuthBooking = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const { showToast } = useToast();

    const requireAuth = (e, redirectAfterLogin) => {
        if (!isAuthenticated) {
            e.preventDefault();
            showToast('Please login to book a vehicle.', 'error');
            navigate('/login', redirectAfterLogin ? { state: { from: { pathname: redirectAfterLogin } } } : undefined);
            return false;
        }
        return true;
    };

    return { isAuthenticated, requireAuth };
};
