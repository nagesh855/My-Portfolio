import React from 'react';
import Avatar from './Avatar';

const OrbitHero = () => {
  return (
    <div className="hero-visual" aria-label="MERN Technology Stack Orbit Animation">
      <div className="orbit-container">
        {/* Orbit Track that rotates around central avatar */}
        <div className="orbit-track" aria-hidden="true">
          {/* M - MongoDB */}
          <div className="orbit-node node-m" title="MongoDB">
            <div className="orbit-node-content">M</div>
          </div>
          {/* E - Express */}
          <div className="orbit-node node-e" title="Express.js">
            <div className="orbit-node-content">E</div>
          </div>
          {/* R - React */}
          <div className="orbit-node node-r" title="React.js">
            <div className="orbit-node-content">R</div>
          </div>
          {/* N - Node.js */}
          <div className="orbit-node node-n" title="Node.js">
            <div className="orbit-node-content">N</div>
          </div>
        </div>

        {/* Center photo avatar with fallback initials */}
        <Avatar initials="SN" alt="Samardi Nageswararao" />
      </div>

      <div className="orbit-legend">
        MongoDB · Express · React · Node.js
      </div>
    </div>
  );
};

export default OrbitHero;
