import React, { useEffect, useRef } from 'react';

const CanvasBackground = ({ theme }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let mouse = { x: null, y: null, radius: 180 };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        
        // Colors mapping to active theme
        const r = Math.random();
        if (theme === 'dark') {
          // Cyberpunk glowing colors (Orange, Purple, Blue)
          if (r < 0.4) {
            this.color = 'rgba(249, 115, 22, '; // Neon Orange
          } else if (r < 0.7) {
            this.color = 'rgba(189, 0, 255, '; // Cyber Purple
          } else {
            this.color = 'rgba(0, 240, 255, '; // Cyber Blue
          }
          this.alpha = Math.random() * 0.5 + 0.2;
        } else {
          // Light mode warm colors (Soft Amber, Slate, Warm Gold)
          if (r < 0.4) {
            this.color = 'rgba(249, 115, 22, '; // Orange
          } else if (r < 0.7) {
            this.color = 'rgba(59, 130, 246, '; // Light Blue
          } else {
            this.color = 'rgba(100, 116, 139, '; // Soft Gray
          }
          this.alpha = Math.random() * 0.3 + 0.1;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.alpha + ')';
        
        if (theme === 'dark') {
          // Dynamic glow on particles in dark mode
          ctx.shadowBlur = 10;
          ctx.shadowColor = this.color.replace('rgba', 'rgb').split(',').slice(0, 3).join(',') + ')';
        } else {
          ctx.shadowBlur = 0;
        }
        
        ctx.fill();
        ctx.shadowBlur = 0; // Reset
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Bounce off walls
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

        // Interactive mouse push/pull effect
        if (mouse.x !== null && mouse.y !== null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            const directionX = dx / distance;
            const directionY = dy / distance;
            this.x -= directionX * force * 1.5;
            this.y -= directionY * force * 1.5;
          }
        }
      }
    }

    const initParticles = () => {
      particles = [];
      const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 10000), 100);
      for (let i = 0; i < numberOfParticles; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        particles.push(new Particle(x, y));
      }
    };

    const drawLines = () => {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
          const dx = particles[a].x - particles[b].x;
          const dy = particles[a].y - particles[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // If close enough, draw web connection
          if (distance < 130) {
            const lineOpacity = theme === 'dark' ? 0.12 : 0.06;
            const opacity = (1 - distance / 130) * lineOpacity;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            
            const grad = ctx.createLinearGradient(
              particles[a].x, particles[a].y,
              particles[b].x, particles[b].y
            );
            grad.addColorStop(0, particles[a].color + opacity + ')');
            grad.addColorStop(1, particles[b].color + opacity + ')');
            
            ctx.strokeStyle = grad;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Draw connections to mouse cursor
        if (mouse.x !== null && mouse.y !== null) {
          const dx = particles[a].x - mouse.x;
          const dy = particles[a].y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouse.radius - 20) {
            const cursorLineOpacity = theme === 'dark' ? 0.22 : 0.10;
            const opacity = (1 - distance / (mouse.radius - 20)) * cursorLineOpacity;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = theme === 'dark' ? `rgba(249, 115, 22, ${opacity})` : `rgba(249, 115, 22, ${opacity * 0.7})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update & Draw particles
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw web grid
      drawLines();

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Initial setup
    resizeCanvas();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [theme]); // Re-init particles on theme change to update colors

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none z-0 transition-colors duration-500 ${
        theme === 'dark' ? 'bg-[#040408]' : 'bg-[#f8fafc]'
      }`}
    />
  );
};

export default CanvasBackground;
