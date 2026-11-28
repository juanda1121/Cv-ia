import Avatar from './Avatar.jsx';
import Icon from './Icon.jsx';
import { profile, isFilled } from '../profile.js';

export default function Header() {
  return (
    <header className="card header area-header">
      <div className="header-top">
        <Avatar size="lg" label={`Foto de ${profile.name}`} />
        <div className="header-info">
          <h1>{profile.name}</h1>
          {profile.availability && (
            <p className="badge">
              <span className="dot" />
              {profile.availability}
            </p>
          )}
          <p className="role">{profile.role}</p>
        </div>
      </div>
      <div className="header-about">
        <p className="summary">{profile.summary}</p>
        {profile.location && (
          <p className={`where ${isFilled(profile.location) ? '' : 'ph'}`}>
            <Icon name="pin" size={15} />
            {profile.location}
          </p>
        )}
      </div>
    </header>
  );
}
