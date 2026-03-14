import React from 'react';
import './PageLoader.css';

const PageLoader = () => (
    <div className="page-loader">
        <div className="page-loader-brand">
            Gs<span className="saffron">Travalio</span>
        </div>
        <div className="page-loader-spinner" />
        <div className="page-loader-text">Loading...</div>
    </div>
);

export default PageLoader;
