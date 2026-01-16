import React, { useState } from 'react';

const ImageWithFallback = ({ src, alt, className, fallbackSrc = 'https://placekitten.com/800/600' }) => {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (imgSrc !== fallbackSrc) setImgSrc(fallbackSrc);
      }}
    />
  );
};

export default ImageWithFallback;

