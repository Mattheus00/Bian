import React, { useState } from 'react';

export default function Photo({ src, alt, className = '' }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(246,181,200,0.42),transparent_32%),linear-gradient(135deg,#251114,#6e1e34_52%,#0f0f0f)] text-center font-serif text-white/82 ${className}`}
      >
        <span className="px-5 text-lg">Substitua por {src}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`object-cover ${className}`}
      onError={() => setError(true)}
    />
  );
}
