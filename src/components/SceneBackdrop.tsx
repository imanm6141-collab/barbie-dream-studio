import React, { useState } from 'react';

interface SceneBackdropProps {
  src: string;
  alt: string;
  overlayClassName?: string;
  fallbackGradient?: string;
}

export const SceneBackdrop: React.FC<SceneBackdropProps> = ({
  src,
  alt,
  overlayClassName = 'bg-gradient-to-b from-pink-950/35 via-pink-900/20 to-rose-950/45',
  fallbackGradient = 'from-pink-200 via-rose-100 to-purple-200',
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className={`absolute inset-0 bg-gradient-to-br ${fallbackGradient}`} />
      {!failed && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center transition-opacity duration-500"
        />
      )}
      <div className={`absolute inset-0 ${overlayClassName}`} />
    </div>
  );
};
