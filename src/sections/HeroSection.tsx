import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleLine1Ref = useRef<HTMLDivElement>(null);
  const titleLine2Ref = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [typedText, setTypedText] = useState('');
  const fullText = '[系统时间]: 2026.04.21 | [地点]: 虚拟会议大厅 | [状态]: 多智能体冲突检测中...';

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {});
    }

    // Title character animation
    const line1Chars = titleLine1Ref.current?.querySelectorAll('.char');
    const line2Chars = titleLine2Ref.current?.querySelectorAll('.char');

    if (line1Chars) {
      gsap.set(line1Chars, { opacity: 0, filter: 'blur(10px)' });
      gsap.to(line1Chars, {
        opacity: 1,
        filter: 'blur(0px)',
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.03,
      });
    }

    if (line2Chars) {
      gsap.set(line2Chars, { opacity: 0, filter: 'blur(10px)' });
      gsap.to(line2Chars, {
        opacity: 1,
        filter: 'blur(0px)',
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.03,
        delay: 0.7,
      });
    }

    // Inner brightness wave
    const allChars = [
      ...(line1Chars || []),
      ...(line2Chars || []),
    ];
    allChars.forEach((char, i) => {
      const brightness = 1 - Math.abs(Math.sin(i * 0.4)) * 0.4;
      gsap.to(char, {
        opacity: brightness,
        duration: 2,
        delay: 1.5 + i * 0.02,
        ease: 'sine.inOut',
      });
    });

    // Typewriter effect
    let charIndex = 0;
    const typeInterval = setInterval(() => {
      if (charIndex <= fullText.length) {
        setTypedText(fullText.slice(0, charIndex));
        charIndex++;
      } else {
        clearInterval(typeInterval);
      }
    }, 40);

    return () => clearInterval(typeInterval);
  }, []);

  const splitChars = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char inline-block" style={{ opacity: 0 }}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/hero-hall.mp4"
        muted
        loop
        playsInline
        autoPlay
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: '#0A1628',
          mixBlendMode: 'multiply',
          opacity: 0.75,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4">
        {/* Main Title */}
        <div className="text-center">
          <div
            ref={titleLine1Ref}
            className="font-display text-yalta-bone font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight"
            style={{ letterSpacing: '-0.05em' }}
          >
            {splitChars('AI雅尔塔')}
          </div>
          <div
            ref={titleLine2Ref}
            className="font-heading text-yalta-red font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl mt-2 tracking-tight"
            style={{ letterSpacing: '-0.03em' }}
          >
            {splitChars(': 2026')}
          </div>
        </div>

        {/* Typewriter subtitle */}
        <div
          ref={subtitleRef}
          className="font-mono text-yalta-grey text-xs sm:text-sm mt-8 tracking-widest"
          style={{ minHeight: '1.5em' }}
        >
          {typedText}
          <span
            className="inline-block w-2 h-4 bg-yalta-red ml-1 align-middle"
            style={{ animation: 'cursor-blink 1s step-end infinite' }}
          />
        </div>

        {/* Decorative UI elements */}
        <div className="absolute bottom-8 left-8 font-mono text-yalta-grey text-xs opacity-40">
          <div className="border border-yalta-grey/30 p-3">
            <div>// 监控系统</div>
            <div className="text-yalta-red mt-1">● 实时</div>
            <div>AGENT_COUNT: 5</div>
            <div>CONFLICT_LEVEL: HIGH</div>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 font-mono text-yalta-grey text-xs opacity-40">
          <div className="border border-yalta-grey/30 p-3 text-right">
            <div>// 议题状态</div>
            <div className="mt-1">
              <span className="text-yalta-amber">议题1</span> <span className="text-yalta-red">[冲突]</span>
            </div>
            <div>
              <span className="text-yalta-amber">议题2</span> <span className="text-yalta-red">[冲突]</span>
            </div>
            <div>
              <span className="text-yalta-amber">议题3</span> <span className="text-yalta-red">[冲突]</span>
            </div>
            <div>
              <span className="text-yalta-amber">议题4</span> <span className="text-yalta-red">[冲突]</span>
            </div>
          </div>
        </div>

        {/* Scan line effect */}
        <div
          className="absolute left-0 w-full h-px bg-yalta-red/20 pointer-events-none"
          style={{ animation: 'scan-line 4s linear infinite' }}
        />
      </div>
    </section>
  );
}
