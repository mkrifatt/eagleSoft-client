import React from 'react';
import Header from '../Header/Header';
import Services from '../Services/Services';
import Skills from '../Skills/Skills';
import Slider from '../Slider/Slider';
import './Home.css';

const Home = () => {
    return (
        <>
            <Header />
            <Skills />
            <Services />
            <Slider />
            <footer className="container py-4 text-secondary">EagleSoft IT Solution · Portfolio demo. No payments, personal information or real service appointments.</footer>
        </>
    );
};

export default Home;
