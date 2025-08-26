import React from 'react';
import './AdminCard.css';
import SocialLinks from './../SocialLinks';
import profileImg from "../../assets/img/profile.svg"

const AdminCard = ({ admin }) => {

  return (
    <li className="admin-card">
      <img
        src={admin.image || profileImg}
        alt={`${admin.name} — фото`}
        width="112"
        height="150"
      />
      {/* Информация об администраторе */}
      <div className="admin-info">
        <h3 className="admin-name">{admin.name}</h3>
        <p className="admin-post">{admin.post}</p>
        <SocialLinks 
          links={admin.socialLinks} 
          personName={admin.name} 
          className="admin-social" 
        />
      </div>
    </li>
  );
};

export default AdminCard;
