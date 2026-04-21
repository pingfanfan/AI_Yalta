import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { resolutions } from '../data/conferenceData';

gsap.registerPlugin(ScrollTrigger);

export default function ResolutionsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Title animation
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }

    // Resolution cards animation
    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
          delay: i * 0.15,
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
      id="resolutions"
      className="relative w-full py-20 sm:py-32"
      style={{ backgroundColor: '#0A1628' }}
    >
      {/* Section header */}
      <div className="px-6 sm:px-12 mb-16">
        <div className="font-mono text-yalta-red text-xs tracking-widest uppercase">
          // 第三幕：决议
        </div>
        <h2
          ref={titleRef}
          className="font-display text-yalta-bone text-4xl sm:text-5xl md:text-6xl font-black mt-4"
          style={{ letterSpacing: '-0.05em' }}
        >
          最终裁决
        </h2>
        <p className="text-yalta-grey text-sm mt-4 max-w-2xl">
          经过四个议题的深入辩论，以下是5条可执行会议决议。这并非任何一方的完胜，而是四方在激烈辩论后的务实妥协。
        </p>
      </div>

      {/* Resolution cards */}
      <div className="px-6 sm:px-12 space-y-8">
        {resolutions.map((res, index) => (
          <div
            key={res.id}
            ref={(el) => { cardsRef.current[index] = el; }}
            className="relative border border-yalta-grey/20 overflow-hidden group hover:border-yalta-red/40 transition-colors duration-500"
            style={{
              background: 'linear-gradient(135deg, rgba(10,22,40,0.95) 0%, rgba(230,57,70,0.03) 100%)',
              backdropFilter: 'blur(4px)',
            }}
          >
            {/* Resolution number */}
            <div className="absolute top-4 right-4 font-heading font-black text-6xl sm:text-8xl opacity-5 text-yalta-red">
              {String(index + 1).padStart(2, '0')}
            </div>

            <div className="relative z-10 p-6 sm:p-8">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 w-12 h-12 bg-yalta-red/20 border border-yalta-red/40 flex items-center justify-center">
                  <span className="font-heading font-black text-yalta-red text-lg">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display text-yalta-bone text-lg sm:text-xl font-bold leading-tight">
                  {res.title}
                </h3>
              </div>

              {/* Content points */}
              <div className="space-y-3 mb-6">
                {res.content.map((point, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="flex-shrink-0 w-1.5 h-1.5 bg-yalta-amber mt-2" />
                    <p className="text-yalta-bone/80 text-sm leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              {/* Mechanism */}
              <div className="border-t border-yalta-grey/20 pt-4">
                <div className="font-mono text-yalta-grey text-xs uppercase tracking-wider mb-3">
                  执行机制
                </div>
                <div className="space-y-2">
                  {res.mechanism.map((mech, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span className="flex-shrink-0 font-mono text-yalta-red text-xs mt-0.5">
                        [{String(i + 1).padStart(2, '0')}]
                      </span>
                      <p className="text-yalta-grey text-sm">{mech}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom accent line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-yalta-red/30" />
          </div>
        ))}
      </div>

      {/* Conclusion quote */}
      <div className="px-6 sm:px-12 mt-20">
        <div className="max-w-3xl mx-auto text-center p-8 border border-yalta-amber/20 bg-yalta-amber/5">
          <p className="font-display text-yalta-bone/90 text-lg sm:text-xl leading-relaxed italic">
            "安全与开放的平衡，创新与责任的平衡，竞争与合作的平衡——这三对张力将在未来十年持续塑造AI治理的轮廓。"
          </p>
          <div className="font-mono text-yalta-grey text-xs mt-4 tracking-wider">
            —— 主持人结语
          </div>
        </div>
      </div>
    </section>
  );
}
