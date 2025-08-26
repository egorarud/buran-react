import React, { useState } from 'react';
import './Calendar.css';
import { schedule } from '../../assets/data/data';

const Calendar = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Функция для экспорта расписания в .ics формат
  const exportToICS = () => {
    // Создаем содержимое .ics файла
    let icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Buran Hockey Team//Calendar//RU',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:Расписание игр БУРАН',
      'X-WR-CALDESC:Расписание хоккейных игр команды БУРАН'
    ];

    // Добавляем каждую игру
    schedule.forEach((game, index) => {
      const gameDate = new Date(game.date);
      const startTime = new Date(gameDate);
      const [hours, minutes] = game.time.split(':');
      startTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
      
      const endTime = new Date(startTime);
      endTime.setHours(startTime.getHours() + 2); // Игра длится 2 часа

      const startDate = startTime.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
      const endDate = endTime.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
      const createdDate = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

      icsContent.push(
        'BEGIN:VEVENT',
        `UID:game-${index}@buran-team.ru`,
        `DTSTAMP:${createdDate}`,
        `DTSTART:${startDate}`,
        `DTEND:${endDate}`,
        `SUMMARY:Хоккей: БУРАН - ${game.opponent}`,
        `DESCRIPTION:Хоккейная игра команды БУРАН против ${game.opponent}. Время: ${game.time}`,
        `LOCATION:Хоккейная арена`,
        `STATUS:CONFIRMED`,
        `SEQUENCE:0`,
        'END:VEVENT'
      );
    });

    icsContent.push('END:VCALENDAR');

    // Создаем и скачиваем файл
    const blob = new Blob([icsContent.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `buran-schedule-${new Date().getFullYear()}.ics`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  // Функция для получения названия месяца на русском
  const getMonthName = (date) => {
    const months = [
      'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
    ];
    return months[date.getMonth()];
  };

  // Функция для получения года
  const getYear = (date) => {
    return date.getFullYear();
  };

  // Функция для перехода к предыдущему месяцу
  const goToPreviousMonth = () => {
    setCurrentMonth(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() - 1);
      return newDate;
    });
  };

  // Функция для перехода к следующему месяцу
  const goToNextMonth = () => {
    setCurrentMonth(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + 1);
      return newDate;
    });
  };

  // Функция для получения дней недели
  const getDaysOfWeek = () => {
    return ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  };

  // Функция для получения всех дней месяца
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    
    // Получаем день недели первого дня месяца (0 = воскресенье, 1 = понедельник)
    let firstDayOfWeek = firstDay.getDay();
    if (firstDayOfWeek === 0) firstDayOfWeek = 7; // Воскресенье = 7
    
    const days = [];
    
    // Добавляем пустые ячейки для дней предыдущего месяца
    for (let i = 1; i < firstDayOfWeek; i++) {
      days.push({ day: null, isCurrentMonth: false });
    }
    
    // Добавляем дни текущего месяца
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ 
        day: i, 
        isCurrentMonth: true,
        date: new Date(year, month, i)
      });
    }
    
    // Добавляем пустые ячейки для дней следующего месяца, чтобы заполнить сетку
    const remainingCells = 42 - days.length; // 6 строк * 7 дней = 42
    for (let i = 0; i < remainingCells; i++) {
      days.push({ day: null, isCurrentMonth: false });
    }
    
    return days;
  };

  // Функция для получения игр на определенную дату
  const getGamesForDate = (date) => {
    if (!date) return [];
    
    const dateString = date.toISOString().split('T')[0];
    return schedule.filter(game => game.date === dateString);
  };

  // Функция для определения статуса игры
  const getGameStatus = (gameDate) => {
    const now = new Date();
    const game = new Date(gameDate);
    
    if (game < now) {
      return 'completed';
    } else if (game.toDateString() === now.toDateString()) {
      return 'today';
    } else {
      return 'upcoming';
    }
  };

  const days = getDaysInMonth(currentMonth);
  const daysOfWeek = getDaysOfWeek();

  return (
    <section className="calendar" id="calendar">
      <h2>Календарь игр</h2>
      <div className="calendar-content">

        {/* Навигация по месяцам */}
        <div className="calendar-navigation">
          <button 
            className="calendar-nav-btn" 
            onClick={goToPreviousMonth}
            title="Предыдущий месяц"
          >
            ‹
          </button>
          
          <div className="calendar-current-month">
            <div className="month-name">{getMonthName(currentMonth)}</div>
            <div className="year">{getYear(currentMonth)}</div>
          </div>
          
          <button 
            className="calendar-nav-btn" 
            onClick={goToNextMonth}
            title="Следующий месяц"
          >
            ›
          </button>
        </div>

        {/* Кнопка экспорта */}
        <div className="calendar-export">
          <button 
            className="export-btn" 
            onClick={exportToICS}
            title="Экспорт расписания в календарь"
          >
            📅 Экспорт .ics
          </button>
        </div>

        {/* Календарная сетка */}
        <div className="calendar-grid">
          {/* Заголовки дней недели */}
          <div className="calendar-header">
            {daysOfWeek.map((day, index) => (
              <div key={index} className="calendar-header-cell">
                {day}
              </div>
            ))}
          </div>
          
          {/* Ячейки дней */}
          <div className="calendar-body">
            {days.map((dayData, index) => {
              const games = getGamesForDate(dayData.date);
              const isToday = dayData.date && dayData.date.toDateString() === new Date().toDateString();
              const hasGame = games.length > 0;
              
              return (
                <div 
                  key={index} 
                  className={`calendar-cell ${!dayData.isCurrentMonth ? 'other-month' : ''} ${isToday ? 'today' : ''} ${hasGame ? 'has-game' : ''}`}
                >
                  {dayData.day && (
                    <div className="day-number">{dayData.day}</div>
                  )}
                  
                  {games.length > 0 && (
                    <div className="games-in-cell">
                      {games.map((game, gameIndex) => {
                        const gameStatus = getGameStatus(game.date);
                        
                        return (
                          <div 
                            key={gameIndex} 
                            className={`game-indicator ${gameStatus}`}
                            title={`${game.opponent} - ${game.time}`}
                          >
                            <span className="game-opponent">{game.opponent}</span>
                            <span className="game-time">{game.time}</span>
                            {game.result && (
                              <span className="game-result">{game.result}</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calendar;
