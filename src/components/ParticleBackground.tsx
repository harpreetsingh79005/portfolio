import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    // Adjust density based on screen size
    const particleCount = Math.min(Math.floor((width * height) / 10000), 100);

    const mouse = {
      x: null as number | null,
      y: null as number | null,
      radius: 120,
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        // Slow particles for an ambient, professional feel
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 1;
        
        // Beautiful slate blue & purple nodes
        const colors = ["rgba(99, 102, 241, 0.6)", "rgba(139, 92, 246, 0.6)", "rgba(59, 130, 246, 0.6)"];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce on boundaries
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse interaction (push away slightly)
        if (mouse.x !== null && mouse.y !== null) {
          const dx = this.x - mouse.x;
          const dy = this.y - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x += dx * force * 0.03;
            this.y += dy * force * 0.03;
          }
        }
      }

      draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        context.fillStyle = this.color;
        context.fill();
      }
    }

    // Initialize list of particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Draw neural network lines
    function drawConnections(context: CanvasRenderingContext2D) {
      const maxDistance = 120;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < maxDistance) {
            // Fade connection line based on proximity
            const alpha = (maxDistance - dist) / maxDistance * 0.15;
            context.beginPath();
            context.moveTo(p1.x, p1.y);
            context.lineTo(p2.x, p2.y);
            
            // Create gradient line between blue and purple
            const grad = context.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
            grad.addColorStop(0, `rgba(59, 130, 246, ${alpha})`); // blue
            grad.addColorStop(1, `rgba(139, 92, 246, ${alpha})`); // purple
            
            context.strokeStyle = grad;
            context.lineWidth = 0.8;
            context.stroke();
          }
        }
      }
    }

    function animate() {
      ctx!.clearRect(0, 0, width, height);

      // Simple deep space dark background gradient
      const bgGrad = ctx!.createRadialGradient(
        width / 2,
        height / 2,
        10,
        width / 2,
        height / 2,
        Math.max(width, height)
      );
      bgGrad.addColorStop(0, "#0a0a16");
      bgGrad.addColorStop(1, "#030712");
      ctx!.fillStyle = bgGrad;
      ctx!.fillRect(0, 0, width, height);

      // Draw standard connection lines
      drawConnections(ctx!);

      // Draw and update node particles
      particles.forEach((p) => {
        p.update();
        p.draw(ctx!);
      });

      // Show subtle mouse attraction glow ring
      if (mouse.x !== null && mouse.y !== null) {
        ctx!.beginPath();
        ctx!.arc(mouse.x, mouse.y, mouse.radius * 0.4, 0, Math.PI * 2);
        const mouseGrad = ctx!.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          mouse.radius * 0.4
        );
        mouseGrad.addColorStop(0, "rgba(99, 102, 241, 0.05)");
        mouseGrad.addColorStop(1, "rgba(99, 102, 241, 0)");
        ctx!.fillStyle = mouseGrad;
        ctx!.fill();
      }

      animationId = requestAnimationFrame(animate);
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles.length = 0;
      const newCount = Math.min(Math.floor((width * height) / 10000), 100);
      for (let i = 0; i < newCount; i++) {
        particles.push(new Particle());
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-50 pointer-events-none"
      id="neural-network-canvas"
    />
  );
}
