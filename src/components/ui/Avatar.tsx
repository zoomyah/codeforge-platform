import { useState } from 'react';

interface AvatarProps {
  name: string;
  src?: string;
  size?: number;
}

/** Circular avatar with graceful initials fallback if the image fails to load. */
export function Avatar({ name, src, size = 24 }: AvatarProps) {
  const [errored, setErrored] = useState(false);
  const initials = name.slice(0, 2).toUpperCase();

  if (src && !errored) {
    return (
      <img
        src={src}
        alt=""
        onError={() => setErrored(true)}
        style={{ width: size, height: size }}
        className="rounded-full border border-border object-cover bg-surface"
      />
    );
  }
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full bg-surface border border-border flex items-center justify-center text-[10px] text-muted font-semibold"
    >
      {initials}
    </div>
  );
}
