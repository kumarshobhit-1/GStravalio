import React, { useState, useEffect, useRef } from 'react';
import useScrollReveal from '../../hooks/useScrollReveal';
import '../common/ScrollReveal.css';
import './StatsCounter.css';

const statsData = [
    { value: 500, suffix: '+', label: 'Vehicles Listed' },
    { value: 50, suffix: '+', label: 'Cities Covered' },
    { value: 200, suffix: '+', label: 'Verified Vendors' },
    { value: 15000, suffix: '+', label: 'Happy Customers' },
];

const formatNumber = (num) => {
    if (num >= 1000) return (num / 1000).toFixed(num % 1000 === 0 ? 0 : 1) + 'K';
    return num.toString();
};

const useCountUp = (target, isVisible, duration = 2000) => {
    const [count, setCount] = useState(0);
    const hasAnimated = useRef(false);

    useEffect(() => {
        if (!isVisible || hasAnimated.current) return;
        hasAnimated.current = true;

        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const stepTime = duration / steps;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, stepTime);

        return () => clearInterval(timer);
    }, [isVisible, target, duration]);

    return count;
};

const StatItem = ({ value, suffix, label, isVisible }) => {
    const count = useCountUp(value, isVisible);
    return (
        <div className="stat-item">
            <div className="stat-number">{formatNumber(count)}{suffix}</div>
            <div className="stat-label">{label}</div>
        </div>
    );
};

const StatsCounter = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    const gridRevealRef = useScrollReveal({ threshold: 0.2 });

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="stats-section" ref={sectionRef}>
            <div className="container">
                <div className="stats-grid scroll-reveal stagger-children" ref={gridRevealRef}>
                    {statsData.map((stat, i) => (
                        <StatItem key={i} {...stat} isVisible={isVisible} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default StatsCounter;
