import React, { useState } from 'react';
import './Media.css';
import { media } from '../../assets/data/data';
import Modal from '../Modal/Modal';
import Slider from '../Slider/Slider';

export default function Media() {
  const [selectedMedia, setSelectedMedia] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleMediaClick = (item) => {
    setSelectedMedia(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedMedia(null);
  };

  // Преобразуем альбом в формат для Slider
  const prepareSlidesForSlider = (albom) => {
    if (!albom || albom.length === 0) return [];
    
    return albom.map((image, index) => ({
      img: image,
      link: '#', // Можно оставить как есть или убрать ссылку
      alt: `${selectedMedia?.name} - фото ${index + 1}`
    }));
  };

  return (
    <section className="media" id="media">
        <div className="media-content">
            <h1>Фото и видео</h1>
            <ul className="media-list">
                {media.map((item, index) => (
                    <li 
                        key={index}
                        className="media-item" 
                        onClick={() => handleMediaClick(item)}
                        style={{ cursor: 'pointer' }}
                    >
                        <img src={item.image} alt="Media" />
                        <h3>{item.name}</h3>
                        <p>{item.date}</p>
                    </li>
                ))}
            </ul>
        </div>

        {isModalOpen && selectedMedia && (
            <Modal title={selectedMedia.name} onClose={closeModal} children={<Slider slides={prepareSlidesForSlider(selectedMedia.albom)} />} />
        )}
    </section>
  );
}

