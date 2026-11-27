import React, { useState, useEffect } from 'react';

const Typewriter = ({ strings = [], speed = 90, deleteSpeed = 40, pause = 1800 }) => {
  const [stringIndex, setStringIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!strings.length) return;

    const currentFull = strings[stringIndex];
    let timer;

    if (!isDeleting) {
      if (text.length < currentFull.length) {
        timer = setTimeout(() => {
          setText(currentFull.slice(0, text.length + 1));
        }, speed);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pause);
      }
    } else {
      if (text.length > 0) {
        timer = setTimeout(() => {
          setText(currentFull.slice(0, text.length - 1));
        }, deleteSpeed);
      } else {
        setIsDeleting(false);
        setStringIndex((prev) => (prev + 1) % strings.length);
      }
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, stringIndex, strings, speed, deleteSpeed, pause]);

  return (
    <div className="typewriter-container" aria-live="polite">
      <span className="typewriter-text">{text}</span>
    </div>
  );
};

export default Typewriter;
