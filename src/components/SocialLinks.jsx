import React from 'react';

const SocialLinks = ({ links, personName, className = '' }) => {
  const getSocialPlatform = (url) => {
    if (url.includes('instagram')) return 'Instagram';
    if (url.includes('facebook')) return 'Facebook';
    if (url.includes('vk')) return 'VK';
    if (url.includes('telegram')) return 'Telegram';
    return 'Сеть';
  };

  if (!links || links.length === 0) {
    return null;
  }

  return (
    <ul className={className}>
      {links.map((url, index) => (
        <li key={index}>
          <a
            href={url}
            aria-label={`${getSocialPlatform(url)} ${personName}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {getSocialPlatform(url)}
          </a>
        </li>
      ))}
    </ul>
  );
};

export default SocialLinks;
