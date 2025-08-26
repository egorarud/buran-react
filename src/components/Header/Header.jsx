import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const smoothScroll = (targetId) => {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    smoothScroll(targetId);
    closeMenu();
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Отслеживание активного раздела при скролле
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['#home', '#team', '#calendar', '#media', '#contacts'];
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Принудительная активация контактов при скролле в самый низ
      if (scrollPosition + windowHeight >= documentHeight - 150) {
        setActiveSection('#contacts');
        return;
      }

      // Проверяем каждый раздел в обратном порядке (снизу вверх)
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.querySelector(sections[i]);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;
          
          if (scrollPosition >= sectionTop - 150 && scrollPosition < sectionBottom - 50) {
            setActiveSection(sections[i]);
            return;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Проверяем при загрузке

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header>
        <div className="logo">
          <a href="#home" onClick={(e) => handleNavClick(e, '#home')}>
            <img src="logo.svg" alt="Логотип клуба" />
          </a>
        </div>
        
        {/* Кнопка-бургер для мобильных устройств */}
        <button 
          className={`burger-menu ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Открыть меню"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Мобильное меню */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <nav>
            <ul>
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => handleNavClick(e, '#home')}
                  className={activeSection === '#home' ? 'active' : ''}
                >
                  Главная
                </a>
              </li>
              <li>
                <a 
                  href="#team" 
                  onClick={(e) => handleNavClick(e, '#team')}
                  className={activeSection === '#team' ? 'active' : ''}
                >
                  Команда
                </a>
              </li>
              <li>
                <a 
                  href="#calendar" 
                  onClick={(e) => handleNavClick(e, '#calendar')}
                  className={activeSection === '#calendar' ? 'active' : ''}
                >
                  Расписание
                </a>
              </li>
              <li>
                <a 
                  href="#media" 
                  onClick={(e) => handleNavClick(e, '#media')}
                  className={activeSection === '#media' ? 'active' : ''}
                >
                  Фото и видео
                </a>
              </li>
              <li>
                <a 
                  href="#contacts" 
                  onClick={(e) => handleNavClick(e, '#contacts')}
                  className={activeSection === '#contacts' ? 'active' : ''}
                >
                  Контакты
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Десктопное меню */}
        <nav className="desktop-nav">
          <ul>
            <li>
              <a 
                href="#home" 
                onClick={(e) => handleNavClick(e, '#home')}
                className={activeSection === '#home' ? 'active' : ''}
              >
                Главная
              </a>
            </li>
            <li>
              <a 
                href="#team" 
                onClick={(e) => handleNavClick(e, '#team')}
                className={activeSection === '#team' ? 'active' : ''}
              >
                Команда
              </a>
            </li>
            <li>
              <a 
                href="#calendar" 
                onClick={(e) => handleNavClick(e, '#calendar')}
                className={activeSection === '#calendar' ? 'active' : ''}
              >
                Расписание
              </a>
            </li>
            <li>
              <a 
                href="#media" 
                onClick={(e) => handleNavClick(e, '#media')}
                className={activeSection === '#media' ? 'active' : ''}
              >
                Фото и видео
              </a>
            </li>
            <li>
              <a 
                href="#contacts" 
                onClick={(e) => handleNavClick(e, '#contacts')}
                className={activeSection === '#contacts' ? 'active' : ''}
              >
                Контакты
              </a>
            </li>
          </ul>
        </nav>
    </header>
  );
};

export default Header;
