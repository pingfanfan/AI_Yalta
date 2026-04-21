import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { agents } from '../data/conferenceData';

gsap.registerPlugin(ScrollTrigger);

export default function AgentsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards.length) return;

    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { x: '100vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 40%',
            toggleActions: 'play none none reverse',
          },
          delay: i * 0.1,
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="agents"
      className="relative w-full py-20 sm:py-32"
      style={{ backgroundColor: '#0A1628' }}
    >
      {/* Section label */}
      <div className="px-6 sm:px-12 mb-12">
        <div className="font-mono text-yalta-red text-xs tracking-widest uppercase">
          // 第一幕：对垒
        </div>
        <h2
          className="font-display text-yalta-bone text-4xl sm:text-5xl md:text-6xl font-black mt-4"
          style={{ letterSpacing: '-0.05em' }}
        >
          五大智能体势力
        </h2>
      </div>

      {/* Agent cards - horizontal scroll on mobile, grid on desktop */}
      <div className="px-6 sm:px-12">
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-0 lg:h-[70vh]">
          {agents.map((agent, index) => (
            <div
              key={agent.id}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="relative group overflow-hidden border border-yalta-grey/20 flex-1 min-h-[200px] lg:min-h-0 transition-all duration-500 hover:flex-[1.5] cursor-pointer"
              style={{ backgroundColor: agent.colorBg }}
            >
              {/* Large vertical text */}
              <div
                className="absolute left-2 top-0 bottom-0 font-heading font-black text-6xl lg:text-8xl writing-mode-vertical opacity-5 group-hover:opacity-10 transition-opacity"
                style={{
                  writingMode: 'vertical-rl',
                  textOrientation: 'mixed',
                  color: agent.color,
                }}
              >
                {agent.nameEn}
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 lg:p-8 h-full flex flex-col justify-between">
                {/* Top: Role badge */}
                <div>
                  <div
                    className="inline-block px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: agent.color,
                      color: '#0A1628',
                    }}
                  >
                    {agent.roleLabel}
                  </div>
                </div>

                {/* Middle: Image & Info */}
                <div className="flex flex-col sm:flex-row lg:flex-col gap-4 mt-4">
                  <div className="w-20 h-24 sm:w-24 sm:h-32 lg:w-full lg:h-40 overflow-hidden border border-yalta-grey/30 flex-shrink-0">
                    <img
                      src={agent.image}
                      alt={agent.name}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-yalta-bone text-xl lg:text-2xl font-bold">
                      {agent.name}
                    </h3>
                    <div className="font-mono text-yalta-grey text-xs mt-1">
                      {agent.company}
                    </div>
                    <p className="text-yalta-bone/70 text-sm mt-3 leading-relaxed line-clamp-3 lg:line-clamp-none">
                      {agent.stance}
                    </p>
                  </div>
                </div>

                {/* Bottom: Quote */}
                <div className="mt-4 pt-4 border-t border-yalta-grey/20">
                  <p
                    className="text-xs italic leading-relaxed"
                    style={{ color: agent.color }}
                  >
                    "{agent.quote.slice(0, 60)}..."
                  </p>
                </div>
              </div>

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  boxShadow: `inset 0 0 60px ${agent.color}20`,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
