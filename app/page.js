'use client';

import { useState, useEffect, useRef } from 'react';

const motivationalQuotes = [
  "Kesuksesan adalah hasil dari persiapan, kerja keras, dan belajar dari kegagalan.",
  "Jangan pernah menyerah pada impianmu, karena mimpi adalah awal dari segalanya.",
  "Setiap hari adalah kesempatan baru untuk menjadi lebih baik dari kemarin.",
  "Percaya pada dirimu sendiri, karena kamu lebih kuat dari yang kamu kira.",
  "Kehidupan seperti sungai, terus mengalir meski ada batu di jalannya.",
  "Ketenangan pikiran adalah kunci untuk mencapai tujuan hidupmu.",
  "Seperti hutan yang kuat, kamu juga bisa bertahan dalam badai kehidupan.",
  "Mulailah dari mana kamu berdiri, gunakan apa yang kamu punya, lakukan apa yang bisa kamu lakukan."
];

export default function Home() {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const startTimeRef = useRef(null);

  const QUOTE_DURATION = 5000; // 5 seconds per quote

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let offset = 0;

    const drawBackground = () => {
      const width = canvas.width;
      const height = canvas.height;

      // Sky gradient
      const skyGradient = ctx.createLinearGradient(0, 0, 0, height * 0.6);
      skyGradient.addColorStop(0, '#87CEEB');
      skyGradient.addColorStop(1, '#B0E0E6');
      ctx.fillStyle = skyGradient;
      ctx.fillRect(0, 0, width, height * 0.6);

      // Trees (forest background)
      for (let i = 0; i < 15; i++) {
        const x = (i * width / 15) + offset % 50;
        const treeHeight = 150 + Math.sin(i) * 30;

        // Tree trunk
        ctx.fillStyle = '#654321';
        ctx.fillRect(x - 5, height * 0.4, 10, treeHeight * 0.3);

        // Tree foliage
        ctx.fillStyle = '#228B22';
        ctx.beginPath();
        ctx.moveTo(x, height * 0.4);
        ctx.lineTo(x - 30, height * 0.4 + 50);
        ctx.lineTo(x + 30, height * 0.4 + 50);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(x, height * 0.4 + 30);
        ctx.lineTo(x - 25, height * 0.4 + 70);
        ctx.lineTo(x + 25, height * 0.4 + 70);
        ctx.closePath();
        ctx.fill();
      }

      // Ground/riverbank
      const groundGradient = ctx.createLinearGradient(0, height * 0.6, 0, height * 0.75);
      groundGradient.addColorStop(0, '#8B7355');
      groundGradient.addColorStop(1, '#A0826D');
      ctx.fillStyle = groundGradient;
      ctx.fillRect(0, height * 0.6, width, height * 0.15);

      // River
      const riverGradient = ctx.createLinearGradient(0, height * 0.75, 0, height);
      riverGradient.addColorStop(0, '#4682B4');
      riverGradient.addColorStop(0.5, '#5F9EA0');
      riverGradient.addColorStop(1, '#4682B4');
      ctx.fillStyle = riverGradient;
      ctx.fillRect(0, height * 0.75, width, height * 0.25);

      // River waves
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        const y = height * 0.75 + i * 15;
        for (let x = 0; x < width; x += 20) {
          const waveY = y + Math.sin((x + offset * 2) * 0.05 + i) * 3;
          if (x === 0) ctx.moveTo(x, waveY);
          else ctx.lineTo(x, waveY);
        }
        ctx.stroke();
      }

      // Sun/light reflection
      const sunX = width * 0.8;
      const sunY = height * 0.15;
      const sunGradient = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 50);
      sunGradient.addColorStop(0, 'rgba(255, 255, 200, 0.8)');
      sunGradient.addColorStop(1, 'rgba(255, 255, 200, 0)');
      ctx.fillStyle = sunGradient;
      ctx.fillRect(0, 0, width, height);

      offset += 0.5;
    };

    const animate = () => {
      drawBackground();
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const animate = (timestamp) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const newProgress = (elapsed / QUOTE_DURATION) * 100;

      if (newProgress >= 100) {
        setCurrentQuote((prev) => (prev + 1) % motivationalQuotes.length);
        setProgress(0);
        startTimeRef.current = timestamp;
      } else {
        setProgress(newProgress);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, currentQuote]);

  const handlePlayPause = () => {
    if (isPlaying) {
      startTimeRef.current = null;
      setProgress(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentQuote((prev) => (prev + 1) % motivationalQuotes.length);
    setProgress(0);
    startTimeRef.current = null;
  };

  const handlePrev = () => {
    setCurrentQuote((prev) => (prev - 1 + motivationalQuotes.length) % motivationalQuotes.length);
    setProgress(0);
    startTimeRef.current = null;
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      boxSizing: 'border-box'
    }}>
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: '900px',
        aspectRatio: '16/9',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <canvas
          ref={canvasRef}
          width={1280}
          height={720}
          style={{
            width: '100%',
            height: '100%',
            display: 'block'
          }}
        />

        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
          background: 'rgba(0,0,0,0.3)'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.95)',
            padding: '40px 50px',
            borderRadius: '15px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
            maxWidth: '700px',
            textAlign: 'center'
          }}>
            <p style={{
              fontSize: '28px',
              lineHeight: '1.6',
              color: '#333',
              margin: 0,
              fontWeight: '500',
              fontFamily: 'Georgia, serif'
            }}>
              {motivationalQuotes[currentQuote]}
            </p>
          </div>
        </div>

        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'rgba(255,255,255,0.3)'
        }}>
          <div style={{
            height: '100%',
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #4CAF50, #8BC34A)',
            transition: 'width 0.1s linear'
          }} />
        </div>
      </div>

      <div style={{
        marginTop: '30px',
        display: 'flex',
        gap: '15px',
        alignItems: 'center'
      }}>
        <button
          onClick={handlePrev}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            background: 'rgba(255,255,255,0.9)',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: '600',
            transition: 'all 0.3s',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
          }}
        >
          ← Sebelumnya
        </button>

        <button
          onClick={handlePlayPause}
          style={{
            padding: '15px 35px',
            fontSize: '18px',
            background: isPlaying ? '#FF5252' : '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: '700',
            transition: 'all 0.3s',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
          }}
        >
          {isPlaying ? '⏸ Pause' : '▶ Play'}
        </button>

        <button
          onClick={handleNext}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            background: 'rgba(255,255,255,0.9)',
            border: 'none',
            borderRadius: '50px',
            cursor: 'pointer',
            fontWeight: '600',
            transition: 'all 0.3s',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
          }}
        >
          Selanjutnya →
        </button>
      </div>

      <div style={{
        marginTop: '20px',
        color: 'white',
        fontSize: '14px',
        opacity: 0.8
      }}>
        Kutipan {currentQuote + 1} dari {motivationalQuotes.length}
      </div>
    </div>
  );
}
