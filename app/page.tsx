'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './page.module.css';

export default function Home() {
  const pumpkinRef = useRef<HTMLDivElement>(null);
  const [text, setText] = useState('');

  useEffect(() => {
    // Fetch and load the text file
    fetch('/bee_movie.txt')
      .then(res => res.text())
      .then(data => {
        // Join all lines with spaces, ignoring newlines
        const joinedText = data.split('\n').join(' ');
        setText(joinedText);
      })
      .catch(err => console.error('Error loading text:', err));
  }, []);

  useEffect(() => {
    if (!pumpkinRef.current) return;

    const pumpkin = pumpkinRef.current;
    let x = Math.random() * (window.innerWidth - 100);
    let y = Math.random() * (window.innerHeight - 100);
    const speed = 2;
    let velocityX = Math.random() > 0.5 ? speed : -speed;
    let velocityY = Math.random() > 0.5 ? speed : -speed;

    const animate = () => {
      x += velocityX;
      y += velocityY;

      // Bounce off walls
      if (x <= 0 || x >= window.innerWidth - 100) {
        velocityX = -velocityX;
        x = Math.max(0, Math.min(x, window.innerWidth - 100));
      }
      if (y <= 0 || y >= window.innerHeight - 100) {
        velocityY = -velocityY;
        y = Math.max(0, Math.min(y, window.innerHeight - 100));
      }

      pumpkin.style.left = `${x}px`;
      pumpkin.style.top = `${y}px`;

      requestAnimationFrame(animate);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      x = Math.min(x, window.innerWidth - 100);
      y = Math.min(y, window.innerHeight - 100);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <main className={styles.main}>
      <div className={styles.textOverlay}>{text}</div>
      <div ref={pumpkinRef} className={styles.pumpkin}>
        🎃
      </div>
    </main>
  );
}

