import React, { useState } from 'react';

// Attempt to load profile image from client/src/assets/profile.jpg
// If file does not exist or fails to load, gracefully fall back to initial gradient avatar "SN"
let profileImg = null;
try {
  // Use Vite ignore comment to suppress build warning when file is added later by user
  profileImg = new URL(/* @vite-ignore */ '../assets/profile.jpg', import.meta.url).href;
} catch (e) {
  profileImg = null;
}

const Avatar = ({ initials = 'SN', alt = 'Samardi Nageswararao' }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="avatar-wrapper">
      <div className="avatar-inner">
        {profileImg && !imgError ? (
          <img
            src={profileImg}
            alt={alt}
            className="avatar-image"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="avatar-fallback" aria-label={alt}>
            {initials}
          </div>
        )}
      </div>
    </div>
  );
};

export default Avatar;

