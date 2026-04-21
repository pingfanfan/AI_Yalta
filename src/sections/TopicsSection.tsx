import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { topics, agents } from '../data/conferenceData';

gsap.registerPlugin(ScrollTrigger);

function getAgentColor(speakerId: string): string {
  const agent = agents.find(a => a.id === speakerId);
  return agent?.color || '#8D99AE';
}

function DialogueBubble({ entry }: { entry: typeof topics[0]['dialogues'][0] }) {
  const bubbleRef = useRef<HTMLDivElement>(null);
  const color = getAgentColor(entry.speakerId);
  const isLeft = ['dario', 'demis'].includes(entry.speakerId);

  useEffect(() => {
    if (!bubbleRef.current) return;
    gsap.fromTo(
      bubbleRef.current,
      { opacity: 0, x: isLeft ? -40 : 40, y: 20 },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: bubbleRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, [isLeft]);

  return (
    <div
      ref={bubbleRef}
      className={`flex gap-4 mb-6 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
    >
      {/* Avatar indicator */}
      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center font-heading font-black text-sm"
        style={{
          backgroundColor: color + '30',
          color: color,
          border: `1px solid ${color}60`,
        }}
      >
        {entry.speaker.charAt(0)}
      </div>

      {/* Bubble */}
      <div
        className="max-w-[80%] sm:max-w-[65%] p-4 border"
        style={{
          backgroundColor: color + '08',
          borderColor: color + '30',
        }}
      >
        <div className="font-heading font-bold text-xs uppercase tracking-wider mb-2"
          style={{ color }}
        >
          {entry.speaker}
        </div>
        <p className="text-yalta-bone/90 text-sm leading-relaxed">
          {entry.text}
        </p>
      </div>
    </div>
  );
}

export default function TopicsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTopic, setActiveTopic] = useState(0);
  const topicRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    topicRefs.current.forEach((ref, index) => {
      if (!ref) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveTopic(index);
            }
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(ref);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const scrollToTopic = (index: number) => {
    const el = topicRefs.current[index];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="debate"
      className="relative w-full py-20 sm:py-32"
      style={{ backgroundColor: '#0A1628' }}
    >
      {/* Fixed topic navigation */}
      <div className="fixed top-1/2 right-4 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-2">
        {topics.map((topic, i) => (
          <button
            key={topic.id}
            onClick={() => scrollToTopic(i)}
            className={`w-3 h-8 border transition-all duration-300 ${
              activeTopic === i
                ? 'bg-yalta-red border-yalta-red'
                : 'bg-transparent border-yalta-grey/40 hover:border-yalta-grey'
            }`}
            title={topic.title}
          />
        ))}
      </div>

      {/* Section header */}
      <div className="px-6 sm:px-12 mb-16">
        <div className="font-mono text-yalta-red text-xs tracking-widest uppercase">
          // 第二幕：交锋
        </div>
        <h2
          className="font-display text-yalta-bone text-4xl sm:text-5xl md:text-6xl font-black mt-4"
          style={{ letterSpacing: '-0.05em' }}
        >
          四大议题辩论
        </h2>
        <div className="flex items-center gap-4 mt-6 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yalta-red" />
            <span className="font-mono text-xs text-yalta-grey">限制派</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yalta-amber" />
            <span className="font-mono text-xs text-yalta-grey">增长/开源派</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yalta-grey" />
            <span className="font-mono text-xs text-yalta-grey">调和派</span>
          </div>
        </div>
      </div>

      {/* Topics */}
      <div className="px-6 sm:px-12 space-y-32">
        {topics.map((topic, topicIndex) => (
          <div
            key={topic.id}
            ref={(el) => { topicRefs.current[topicIndex] = el; }}
            className="relative"
          >
            {/* Topic header */}
            <div className="mb-12 pb-6 border-b border-yalta-grey/20">
              <div className="font-mono text-yalta-amber text-xs tracking-widest mb-3">
                {topic.title}
              </div>
              <p className="text-yalta-bone/70 text-lg sm:text-xl max-w-3xl leading-relaxed">
                {topic.summary}
              </p>
            </div>

            {/* Host opening */}
            <div className="mb-10 p-6 border-l-2 border-yalta-red bg-yalta-red/5">
              <div className="font-mono text-yalta-red text-xs uppercase tracking-wider mb-2">
                主持人
              </div>
              <p className="text-yalta-bone/80 text-sm leading-relaxed italic">
                {topic.hostOpening}
              </p>
            </div>

            {/* Dialogue flow */}
            <div className="relative">
              {/* Center conflict line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-yalta-red/10 hidden sm:block" />

              {/* Dialogues */}
              <div className="space-y-2">
                {topic.dialogues.map((entry, i) => (
                  <DialogueBubble key={`${topic.id}-dialogue-${i}`} entry={entry} />
                ))}
              </div>
            </div>

            {/* Consensus box */}
            <div className="mt-12 p-6 border border-yalta-amber/30 bg-yalta-amber/5">
              <div className="font-mono text-yalta-amber text-xs uppercase tracking-wider mb-3 flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-yalta-amber" />
                主持人小结
              </div>
              <p className="text-yalta-bone/90 text-sm leading-relaxed">
                {topic.consensus}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
