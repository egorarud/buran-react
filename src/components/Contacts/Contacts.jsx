import React from 'react';
import './Contacts.css';
import HeroSlider from '../Slider/Slider';

const Contacts = () => {
  return (
    <section className="contacts" id="contacts">
        <div className="hero-content">
            <h2>Контакты</h2>
            <p><b>Телефон</b> <br />
            <a href="tel:+79123456789">+7 (912) 345-67-89</a></p>
            <p><b>Адрес</b> <br />
            г. Москва, ул. Ленина, д. 1</p>
            <p><b>Email</b> <br />
            <a href="mailto:info@example.com">info@example.com</a></p>
        </div>
    </section>
  );
};

export default Contacts;
