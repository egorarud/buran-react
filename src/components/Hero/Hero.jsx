import React from 'react';
import './Hero.css';
import HeroSlider from '../Slider/Slider';
import placeholder from '../../assets/img/placeholder-1920x800.jpg';

const Hero = () => {

    const slides = [
        { img: placeholder, link: "#" },
        { img: placeholder, link: "#" },
        { img: placeholder, link: "#" },
    ];
  return (
    <section className="hero" id="home">
        <div className="hero-content">
            <HeroSlider slides={slides} />
        </div>
    </section>
  );
};

export default Hero;
