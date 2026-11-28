import { useState } from 'react';
import { profile } from '../profile.js';

// Foto redonda. Si la foto no existe, muestra las iniciales.
// size: 'lg' (encabezado), 'sm' (cabecera del chat), 'xs' (mensajes)
export default function Avatar({ size = 'lg', label = '' }) {
  const [failed, setFailed] = useState(false);

  if (profile.photo && !failed) {
    return (
      <img
        className={`avatar avatar-${size}`}
        src={profile.photo}
        alt={label}
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className={`avatar avatar-${size} avatar-fallback`} aria-hidden="true">
      {profile.initials}
    </div>
  );
}
