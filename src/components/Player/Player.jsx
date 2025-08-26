import React from 'react';
import './Player.css';
import SocialLinks from './../SocialLinks';
import profileImg from "../../assets/img/profile.svg"

const Player = ({ player }) => {
  const formatDate = (dateString) => {
    return dateString.split('-').reverse().join('.');
  };

  return (
    <li className="player">
        <img
          src={player.image || profileImg}
          alt={`${player.name} — портрет`}
          width="150"
          height="300"
        />
      <div className="player-info">
        <h3 className="player-name">#{player.number} {player.name}</h3>
        
        <ul className="player-stats">
          <li>Позиция: <strong>{player.position}</strong></li>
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

export default Player;
