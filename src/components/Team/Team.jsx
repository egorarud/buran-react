import React, { useState } from 'react';
import Player from '../Player/Player';
import AdminCard from '../AdminCard/AdminCard';
import './Team.css';

const Team = ({ players, admins }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [positionFilter, setPositionFilter] = useState('all');

  // Фильтрация игроков по поиску и позиции
  const filteredPlayers = players.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         player.number.toString().includes(searchTerm);
    const matchesPosition = positionFilter === 'all' || player.position === positionFilter;
    return matchesSearch && matchesPosition;
  });

  // Получаем уникальные позиции для фильтра
  const positions = ['all', ...new Set(players.map(player => player.position))];

  return (
    <section id="team" aria-label="Команда">
      <h2>Игроки</h2>
      
      {/* Фильтры и поиск */}
      <div className="team-filters">
        <input
          type="text"
          placeholder="Поиск по имени или номеру..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        
        <select
          value={positionFilter}
          onChange={(e) => setPositionFilter(e.target.value)}
          className="position-filter"
        >
          {positions.map(position => (
            <option key={position} value={position}>
              {position === 'all' ? 'Все позиции' : position}
            </option>
          ))}
        </select>
      </div>

      {/* Список игроков */}
      <ul className="players-list">
        {filteredPlayers.map(player => (
          <Player key={player.number} player={player} />
        ))}
      </ul>

      <h2>Администрация</h2>
      <ul className="admins-list">
        {admins.map(admin => (
          <AdminCard key={admin.name} admin={admin} />
        ))}
      </ul>
    </section>
  );
};

export default Team;
