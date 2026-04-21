export default function FooterSection() {
  return (
    <footer
      id="footer"
      className="relative w-full py-20 sm:py-32 overflow-hidden"
      style={{ backgroundColor: '#070f1a' }}
    >
      {/* Large ARCHIVED text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <div
          className="font-heading font-black text-yalta-grey/[0.04] whitespace-nowrap"
          style={{
            fontSize: 'clamp(8rem, 25vw, 30rem)',
            letterSpacing: '-0.05em',
            transform: 'scaleX(1.3)',
          }}
        >
          ARCHIVED
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6">
        {/* Seal */}
        <div className="w-24 h-24 border-2 border-yalta-red/40 flex items-center justify-center mb-8 rotate-45">
          <div className="-rotate-45 text-center">
            <div className="font-mono text-yalta-red text-[10px] tracking-widest">TOP</div>
            <div className="font-mono text-yalta-red text-[10px] tracking-widest">SECRET</div>
          </div>
        </div>

        {/* Status text */}
        <div className="font-mono text-yalta-grey text-xs sm:text-sm text-center space-y-2 tracking-wider">
          <div className="flex items-center justify-center gap-2">
            <span>模拟结束</span>
            <span className="text-yalta-red">|</span>
            <span>无人类受到伤害</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-yalta-amber">
            <span>YALTA-AI</span>
            <span>2026</span>
          </div>
          <div className="mt-4 flex items-center justify-center">
            <span className="text-yalta-red">_</span>
            <span
              className="w-2 h-4 bg-yalta-red ml-1 inline-block"
              style={{ animation: 'cursor-blink 1s step-end infinite' }}
            />
          </div>
        </div>

        {/* Bottom decorative line */}
        <div className="w-full max-w-xs h-px bg-yalta-grey/20 mt-12" />

        {/* Minimal footer info */}
        <div className="mt-6 font-mono text-yalta-grey/50 text-[10px] text-center">
          <div>CONFIDENTIAL // DO NOT DISTRIBUTE</div>
          <div className="mt-1">CLEARANCE LEVEL: ARCHITECT</div>
        </div>
      </div>
    </footer>
  );
}
