import { useState } from 'react';

interface TeamAvatarProps {
  name: string;
  initials: string;
  photo?: string;
  objectPosition?: string;
  accent: string;
  size?: 'sm' | 'lg';
}

export function TeamAvatar({
  name,
  initials,
  photo,
  objectPosition = '50% 10%',
  accent,
  size = 'lg',
}: TeamAvatarProps) {
  const [imgError, setImgError] = useState(false);

  const dimensions = size === 'lg' ? 'w-[90px] h-[90px] text-xl' : 'w-14 h-14 text-base';
  const showImage = Boolean(photo) && !imgError;

  return (
    <div
      className={`${dimensions} rounded-full overflow-hidden shrink-0 flex items-center justify-center font-display font-bold text-[#f0f4ff] bg-[#111c3a]`}
      style={{
        border: `3px solid ${showImage ? 'var(--accent)' : accent}`,
        boxShadow: `0 0 20px -4px ${showImage ? 'var(--accent)' : accent}`,
      }}
    >
      {showImage ? (
        <img
          src={photo}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover block bg-white"
          style={{ objectPosition }}
        />
      ) : (
        <span
          className="w-full h-full flex items-center justify-center select-none tracking-tight"
          style={{
            background: `radial-gradient(circle at 30% 25%, ${accent}55, #0d1733 78%)`,
          }}
          aria-hidden="true"
        >
          {initials}
        </span>
      )}
    </div>
  );
}
