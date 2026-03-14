import React, { createContext, useContext, useReducer } from 'react';

const initialState = {
    vehicle: null,
    // Step 1 — Trip Details
    pickupDate: '',
    dropDate: '',
    city: '',
    pickupTime: '10:00',
    rentalType: 'self-drive',
    // Step 2 — Personal Info
    name: '',
    phone: '',
    email: '',
    idProof: 'aadhaar',
    // Step 3 — Add-ons
    addOns: [],
    // Step 4 — Result
    bookingId: null,
};

function bookingReducer(state, action) {
    switch (action.type) {
        case 'SET_VEHICLE':
            return { ...state, vehicle: action.payload };
        case 'UPDATE_TRIP':
            return { ...state, ...action.payload };
        case 'UPDATE_PERSONAL':
            return { ...state, ...action.payload };
        case 'TOGGLE_ADDON': {
            const id = action.payload;
            const exists = state.addOns.includes(id);
            return {
                ...state,
                addOns: exists
                    ? state.addOns.filter(a => a !== id)
                    : [...state.addOns, id],
            };
        }
        case 'SET_BOOKING_ID':
            return { ...state, bookingId: action.payload };
        case 'RESET':
            return { ...initialState };
        default:
            return state;
    }
}

const BookingContext = createContext(null);

export const BookingProvider = ({ children }) => {
    const [booking, dispatch] = useReducer(bookingReducer, initialState);
    return (
        <BookingContext.Provider value={{ booking, dispatch }}>
            {children}
        </BookingContext.Provider>
    );
};

export const useBooking = () => {
    const ctx = useContext(BookingContext);
    if (!ctx) throw new Error('useBooking must be used inside BookingProvider');
    return ctx;
};

export default BookingContext;
