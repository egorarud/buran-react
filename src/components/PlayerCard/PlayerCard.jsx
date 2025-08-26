import React from 'react';
import './PlayerCard.css';
import SocialLinks from './../SocialLinks';

const PlayerCard = ({ player }) => {
  const formatDate = (dateString) => {
    return dateString.split('-').reverse().join('.');
  };

  return (
    <li className="player-card">
      {/* Фото игрока */}
      <figure className="player-photo">
        <img
          src={player.image}
          alt={`${player.name} — портрет`}
          width="225"
          height="300"
        />
        <figcaption>
          #{player.number} — {player.name.split(' ').slice(0, 2).join(' ')}
        </figcaption>
      </figure>

      {/* Информация об игроке */}
      <div className="player-info">
        <h3 className="player-name">{player.name}</h3>
        
        <p className="player-number">
          № <strong>{player.number}</strong>
        </p>
        
        <p className="player-position">
          Амплуа: <span className="abbr">{player.position}</span>
        </p>

        {/* Статистика игрока */}
        <ul className="player-stats">
          <li>Рост: <strong>{player.height} см</strong></li>
          <li>Вес: <strong>{player.weight} кг</strong></li>
          <li>
            Дата рождения: <time dateTime={player.birthDate}>
              {formatDate(player.birthDate)}
            </time>
          </li>
          <li>Хват: <strong>{player.grip}</strong></li>
          <li>Гражданство: <span className="flag">{player.birthPlace}</span></li>
        </ul>

        {/* Социальные сети */}
        <SocialLinks 
          links={player.socialLinks} 
          personName={player.name} 
          className="player-social" 
        />
      </div>
    </li>
  );
};

export default PlayerCard;
