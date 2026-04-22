// All animations use the OpenAI card style:
// Full-bleed radial gradient mesh background + white icon/text overlay
// accent / accentMid / accentLight drive the color palette

type AnimProps = { accent: string; accentMid: string; accentLight: string }

// ─── Containment Copilot — soft painterly gradient, no overlays ───────────
export function CopilotAnimation({ accent }: AnimProps) {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        {/* Base: deep navy */}
        {/* Orb 1: bright cyan, top-left bloom */}
        <radialGradient id="cop-g1" cx="22%" cy="18%" r="68%">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity="1" />
          <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.6" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        {/* Orb 2: indigo/violet, bottom-right */}
        <radialGradient id="cop-g2" cx="85%" cy="82%" r="65%">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#6366f1" stopOpacity="0.55" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        {/* Orb 3: periwinkle, top-right */}
        <radialGradient id="cop-g3" cx="80%" cy="12%" r="52%">
          <stop offset="0%" stopColor="#a5b4fc" stopOpacity="0.85" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        {/* Orb 4: sky blue, bottom-left */}
        <radialGradient id="cop-g4" cx="8%" cy="88%" r="50%">
          <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.75" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        {/* Orb 5: soft white-blue center glow */}
        <radialGradient id="cop-g5" cx="50%" cy="50%" r="42%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.35" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <style>{`
          @keyframes cop-b1 { 0%,100%{opacity:0.9} 50%{opacity:1} }
          @keyframes cop-b2 { 0%,100%{opacity:0.75} 50%{opacity:0.95} }
          @keyframes cop-b3 { 0%,100%{opacity:0.6} 50%{opacity:0.85} }
          @keyframes cop-b4 { 0%,100%{opacity:0.55} 50%{opacity:0.8} }
          @keyframes cop-b5 { 0%,100%{opacity:0.3} 50%{opacity:0.5} }
        `}</style>
      </defs>
      <rect width="400" height="240" fill={accent} />
      <rect width="400" height="240" fill="url(#cop-g1)" style={{ animation: 'cop-b1 10s ease-in-out infinite' }} />
      <rect width="400" height="240" fill="url(#cop-g2)" style={{ animation: 'cop-b2 13s ease-in-out infinite' }} />
      <rect width="400" height="240" fill="url(#cop-g3)" style={{ animation: 'cop-b3 7s 1.5s ease-in-out infinite' }} />
      <rect width="400" height="240" fill="url(#cop-g4)" style={{ animation: 'cop-b4 11s 3s ease-in-out infinite' }} />
      <rect width="400" height="240" fill="url(#cop-g5)" style={{ animation: 'cop-b5 8s 0.5s ease-in-out infinite' }} />
    </svg>
  )
}

// ─── Feature Acceptance Review — workflow platform ─────────────────────────
// Indigo/violet mesh · white flowchart nodes · "5,000+ developers"
export function FarAnimation({ accent }: AnimProps) {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="far-g1" cx="20%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#6366f1" stopOpacity="1" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="far-g2" cx="85%" cy="75%" r="55%">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.8" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <style>{`
          @keyframes far-node { 0%,100%{opacity:0.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.06)} }
          @keyframes far-flow { 0%{stroke-dashoffset:40} 100%{stroke-dashoffset:0} }
        `}</style>
      </defs>

      <rect width="400" height="240" fill={accent} />
      <rect width="400" height="240" fill="url(#far-g1)" />
      <rect width="400" height="240" fill="url(#far-g2)" />

      {/* Flow lines */}
      <path d="M100 90 L160 120" stroke="white" strokeWidth="1.5" opacity="0.3" strokeDasharray="4,4"
        style={{ animation: 'far-flow 1.6s linear infinite' }} />
      <path d="M160 120 L240 100" stroke="white" strokeWidth="1.5" opacity="0.3" strokeDasharray="4,4"
        style={{ animation: 'far-flow 1.6s 0.4s linear infinite' }} />
      <path d="M240 100 L300 130" stroke="white" strokeWidth="1.5" opacity="0.3" strokeDasharray="4,4"
        style={{ animation: 'far-flow 1.6s 0.8s linear infinite' }} />

      {/* Nodes */}
      {[
        { x: 100, y: 90, delay: '0s', label: 'Submit' },
        { x: 160, y: 120, delay: '0.3s', label: 'Review' },
        { x: 240, y: 100, delay: '0.6s', label: 'Align' },
        { x: 300, y: 130, delay: '0.9s', label: 'Ship' },
      ].map(({ x, y, delay, label }) => (
        <g key={label} style={{ animation: `far-node 2.4s ${delay} ease-in-out infinite` }}>
          <circle cx={x} cy={y} r="14" fill="rgba(255,255,255,0.15)" stroke="white" strokeWidth="1.5" />
          <text x={x} y={y + 28} textAnchor="middle" fill="white" fontSize="8" fontFamily="system-ui" opacity="0.7">{label}</text>
        </g>
      ))}

      {/* Stat card */}
      <rect x="130" y="160" width="140" height="46" rx="10" fill="rgba(255,255,255,0.12)" />
      <rect x="130" y="160" width="140" height="46" rx="10" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <text x="200" y="179" textAnchor="middle" fill="white" fontSize="20" fontFamily="system-ui" fontWeight="800" letterSpacing="-0.04em">5,000+</text>
      <text x="200" y="196" textAnchor="middle" fill="white" fontSize="9" fontFamily="system-ui" opacity="0.7">developers aligned</text>
    </svg>
  )
}

// ─── Disclosure Scanning — security / release gating ──────────────────────
// Amber/orange mesh · shield + lock icon · "Zero leaks"
export function DisclosureAnimation({ accent }: AnimProps) {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="dis-g1" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="1" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="dis-g2" cx="80%" cy="80%" r="55%">
          <stop offset="0%" stopColor="#ef4444" stopOpacity="0.5" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <style>{`
          @keyframes dis-glow { 0%,100%{filter:drop-shadow(0 0 4px rgba(255,255,255,0.3))} 50%{filter:drop-shadow(0 0 12px rgba(255,255,255,0.7))} }
          @keyframes dis-ring { 0%{r:30;opacity:0.5} 100%{r:52;opacity:0} }
          @keyframes dis-check { 0%,60%{opacity:0;transform:scale(0.5)} 80%{opacity:1;transform:scale(1.1)} 100%{opacity:1;transform:scale(1)} }
        `}</style>
      </defs>

      <rect width="400" height="240" fill={accent} />
      <rect width="400" height="240" fill="url(#dis-g1)" />
      <rect width="400" height="240" fill="url(#dis-g2)" />

      {/* Pulse rings */}
      <circle cx="200" cy="108" r="30" fill="none" stroke="white" strokeWidth="1.5" opacity="0.5"
        style={{ animation: 'dis-ring 2s ease-out infinite' }} />
      <circle cx="200" cy="108" r="30" fill="none" stroke="white" strokeWidth="1.5" opacity="0.5"
        style={{ animation: 'dis-ring 2s 0.6s ease-out infinite' }} />

      {/* Shield */}
      <g transform="translate(200,108)" style={{ animation: 'dis-glow 3s ease-in-out infinite' }}>
        <path d="M0 -26 L20 -16 L20 0 C20 16 0 26 0 26 C0 26 -20 16 -20 0 L-20 -16 Z"
          fill="rgba(255,255,255,0.18)" stroke="white" strokeWidth="2" strokeLinejoin="round" />
        {/* Lock body */}
        <rect x="-8" y="-2" width="16" height="13" rx="3" fill="white" opacity="0.9" />
        <path d="M-5 -2 L-5 -7 C-5 -12 5 -12 5 -7 L5 -2" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Zero leaks label */}
      <rect x="108" y="155" width="184" height="50" rx="10" fill="rgba(255,255,255,0.12)" />
      <rect x="108" y="155" width="184" height="50" rx="10" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <text x="200" y="173" textAnchor="middle" fill="white" fontSize="9" fontFamily="system-ui" fontWeight="500" opacity="0.7" letterSpacing="0.08em">DISCLOSURE SCANNING</text>
      <text x="200" y="192" textAnchor="middle" fill="white" fontSize="13" fontFamily="system-ui" fontWeight="700">25+ features · zero leaks</text>
    </svg>
  )
}

// ─── Dew — AI skincare startup ─────────────────────────────────────────────
// Rose/coral mesh · droplet icon · "Harvard-backed"
export function DewAnimation({ accent }: AnimProps) {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="dew-g1" cx="40%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#f9a8d4" stopOpacity="0.9" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="dew-g2" cx="75%" cy="75%" r="55%">
          <stop offset="0%" stopColor="#fb7185" stopOpacity="0.7" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <style>{`
          @keyframes dew-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
          @keyframes dew-drops { 0%{transform:translateY(-12px);opacity:0} 30%{opacity:1} 70%{opacity:0.7} 100%{transform:translateY(8px);opacity:0} }
          @keyframes dew-ripple { 0%{r:6;opacity:0.6} 100%{r:20;opacity:0} }
        `}</style>
      </defs>

      <rect width="400" height="240" fill={accent} />
      <rect width="400" height="240" fill="url(#dew-g1)" />
      <rect width="400" height="240" fill="url(#dew-g2)" />

      {/* Floating droplets */}
      {[
        { cx: 130, cy: 80, r: 7, delay: '0s' },
        { cx: 270, cy: 70, r: 5, delay: '0.6s' },
        { cx: 310, cy: 140, r: 4, delay: '1.2s' },
        { cx: 90, cy: 150, r: 6, delay: '1.8s' },
      ].map(({ cx, cy, r, delay }, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="white" opacity="0.35"
          style={{ animation: `dew-drops 2.8s ${delay} ease-in-out infinite` }} />
      ))}

      {/* Central droplet */}
      <g transform="translate(200,105)" style={{ animation: 'dew-float 3.5s ease-in-out infinite' }}>
        <path d="M0 -28 C0 -28 -18 -8 -18 8 C-18 18 -10 26 0 26 C10 26 18 18 18 8 C18 -8 0 -28 0 -28 Z"
          fill="rgba(255,255,255,0.25)" stroke="white" strokeWidth="2" />
        {/* Highlight */}
        <ellipse cx="-5" cy="0" rx="4" ry="7" fill="white" opacity="0.4" transform="rotate(-20,-5,0)" />
      </g>

      {/* Ripple */}
      <circle cx="200" cy="113" r="6" fill="none" stroke="white" strokeWidth="1.5"
        style={{ animation: 'dew-ripple 2s ease-out infinite' }} />
      <circle cx="200" cy="113" r="6" fill="none" stroke="white" strokeWidth="1.5"
        style={{ animation: 'dew-ripple 2s 0.8s ease-out infinite' }} />

      {/* Label */}
      <rect x="118" y="158" width="164" height="48" rx="10" fill="rgba(255,255,255,0.14)" />
      <rect x="118" y="158" width="164" height="48" rx="10" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <text x="200" y="175" textAnchor="middle" fill="white" fontSize="9" fontFamily="system-ui" opacity="0.7" letterSpacing="0.08em">DEW · HARVARD-BACKED</text>
      <text x="200" y="193" textAnchor="middle" fill="white" fontSize="12" fontFamily="system-ui" fontWeight="700">Skincare habits that stick</text>
    </svg>
  )
}

// ─── Quick Ink — Surface Pen UX ────────────────────────────────────────────
// Sky blue mesh · pen stroke · "Shipped to Windows"
export function QuickInkAnimation({ accent }: AnimProps) {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="qi-g1" cx="25%" cy="25%" r="70%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="1" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="qi-g2" cx="80%" cy="80%" r="55%">
          <stop offset="0%" stopColor="#0369a1" stopOpacity="0.7" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <style>{`
          @keyframes qi-draw { 0%{stroke-dashoffset:300} 60%{stroke-dashoffset:0} 100%{stroke-dashoffset:0} }
          @keyframes qi-pen  { 0%{transform:translate(58px,62px)} 60%{transform:translate(258px,142px)} 100%{transform:translate(258px,142px)} }
          @keyframes qi-blink { 0%,100%{opacity:1} 50%{opacity:0} }
        `}</style>
      </defs>

      <rect width="400" height="240" fill={accent} />
      <rect width="400" height="240" fill="url(#qi-g1)" />
      <rect width="400" height="240" fill="url(#qi-g2)" />

      {/* Ink stroke path */}
      <path d="M60 64 C100 40 150 120 200 100 C250 80 270 140 340 130"
        fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"
        strokeDasharray="300" opacity="0.9"
        style={{ animation: 'qi-draw 2.5s ease-in-out infinite' }} />

      {/* Pen nib following stroke */}
      <g style={{ animation: 'qi-pen 2.5s ease-in-out infinite' }}>
        <rect x="-5" y="-16" width="10" height="22" rx="2" fill="white" opacity="0.9" />
        <path d="M-5 6 L0 14 L5 6 Z" fill="white" opacity="0.9" />
      </g>

      {/* Cursor blink */}
      <rect x="330" y="122" width="2" height="16" rx="1" fill="white" opacity="0.8"
        style={{ animation: 'qi-blink 1s step-end infinite' }} />

      {/* Label */}
      <rect x="118" y="170" width="164" height="46" rx="10" fill="rgba(255,255,255,0.12)" />
      <rect x="118" y="170" width="164" height="46" rx="10" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <text x="200" y="187" textAnchor="middle" fill="white" fontSize="9" fontFamily="system-ui" opacity="0.7" letterSpacing="0.08em">QUICK INK · WINDOWS</text>
      <text x="200" y="204" textAnchor="middle" fill="white" fontSize="12" fontFamily="system-ui" fontWeight="700">Pen-to-screen, instantly</text>
    </svg>
  )
}

// ─── Xaptum IoT HVAC Demo ──────────────────────────────────────────────────
// Green mesh · network nodes · "Edge computing"
export function XaptumAnimation({ accent }: AnimProps) {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="xap-g1" cx="30%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.9" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="xap-g2" cx="80%" cy="75%" r="55%">
          <stop offset="0%" stopColor="#065f46" stopOpacity="0.8" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <style>{`
          @keyframes xap-node { 0%,100%{opacity:0.5;r:7} 50%{opacity:1;r:9} }
          @keyframes xap-flow  { 0%{stroke-dashoffset:30} 100%{stroke-dashoffset:0} }
          @keyframes xap-hub   { 0%,100%{opacity:0.7;r:16} 50%{opacity:1;r:18} }
        `}</style>
      </defs>

      <rect width="400" height="240" fill={accent} />
      <rect width="400" height="240" fill="url(#xap-g1)" />
      <rect width="400" height="240" fill="url(#xap-g2)" />

      {/* Network edges */}
      {[
        [90, 70, 200, 115],
        [310, 65, 200, 115],
        [75, 160, 200, 115],
        [320, 155, 200, 115],
        [200, 45, 200, 115],
      ].map(([x1,y1,x2,y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth="1.5" opacity="0.25"
          strokeDasharray="6,4" style={{ animation: `xap-flow 1.6s ${i * 0.25}s linear infinite` }} />
      ))}

      {/* Leaf nodes */}
      {[
        { cx: 90, cy: 70, d: '0s' },
        { cx: 310, cy: 65, d: '0.4s' },
        { cx: 75, cy: 160, d: '0.8s' },
        { cx: 320, cy: 155, d: '1.2s' },
        { cx: 200, cy: 45, d: '1.6s' },
      ].map(({ cx, cy, d }) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" fill="rgba(255,255,255,0.25)" stroke="white" strokeWidth="1.5"
          style={{ animation: `xap-node 2.4s ${d} ease-in-out infinite` }} />
      ))}

      {/* Hub node */}
      <circle cx="200" cy="115" r="16" fill="rgba(255,255,255,0.2)" stroke="white" strokeWidth="2"
        style={{ animation: 'xap-hub 2s ease-in-out infinite' }} />
      <text x="200" y="119" textAnchor="middle" fill="white" fontSize="10" fontFamily="system-ui" fontWeight="700">IoT</text>

      {/* Label */}
      <rect x="118" y="170" width="164" height="46" rx="10" fill="rgba(255,255,255,0.12)" />
      <rect x="118" y="170" width="164" height="46" rx="10" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <text x="200" y="187" textAnchor="middle" fill="white" fontSize="9" fontFamily="system-ui" opacity="0.7" letterSpacing="0.08em">XAPTUM · EDGE COMPUTING</text>
      <text x="200" y="204" textAnchor="middle" fill="white" fontSize="12" fontFamily="system-ui" fontWeight="700">Real-world IoT at scale</text>
    </svg>
  )
}

// ─── Carian — med-tech app ─────────────────────────────────────────────────
// Teal mesh · heartbeat + cross · "2nd place"
export function CarianAnimation({ accent }: AnimProps) {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="car-g1" cx="30%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.9" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="car-g2" cx="80%" cy="75%" r="55%">
          <stop offset="0%" stopColor="#0f766e" stopOpacity="0.7" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <style>{`
          @keyframes car-beat { 0%,100%{transform:scale(1)} 20%{transform:scale(1.12)} 40%{transform:scale(1)} 60%{transform:scale(1.06)} 80%{transform:scale(1)} }
          @keyframes car-line { 0%{stroke-dashoffset:200} 100%{stroke-dashoffset:0} }
        `}</style>
      </defs>

      <rect width="400" height="240" fill={accent} />
      <rect width="400" height="240" fill="url(#car-g1)" />
      <rect width="400" height="240" fill="url(#car-g2)" />

      {/* Heartbeat line */}
      <path d="M60 110 L120 110 L140 78 L160 142 L175 110 L215 110 L230 85 L245 132 L260 110 L340 110"
        fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.75"
        strokeDasharray="200" style={{ animation: 'car-line 2s ease-in-out infinite' }} />

      {/* Cross / plus */}
      <g transform="translate(200,55)" style={{ animation: 'car-beat 1.4s ease-in-out infinite' }}>
        <rect x="-5" y="-18" width="10" height="36" rx="3" fill="white" opacity="0.9" />
        <rect x="-18" y="-5" width="36" height="10" rx="3" fill="white" opacity="0.9" />
      </g>

      {/* Label */}
      <rect x="108" y="158" width="184" height="50" rx="10" fill="rgba(255,255,255,0.12)" />
      <rect x="108" y="158" width="184" height="50" rx="10" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <text x="200" y="175" textAnchor="middle" fill="white" fontSize="9" fontFamily="system-ui" opacity="0.7" letterSpacing="0.08em">CARIAN · MED-TECH</text>
      <text x="200" y="196" textAnchor="middle" fill="white" fontSize="12" fontFamily="system-ui" fontWeight="700">Surgical care, reimagined</text>
    </svg>
  )
}

// ─── Yale School of Art Redesign ───────────────────────────────────────────
// Red/orange mesh · grid layout motif · "40+ screens"
export function YaleAnimation({ accent }: AnimProps) {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="yal-g1" cx="25%" cy="25%" r="65%">
          <stop offset="0%" stopColor="#fb923c" stopOpacity="0.9" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="yal-g2" cx="80%" cy="80%" r="55%">
          <stop offset="0%" stopColor="#9f1239" stopOpacity="0.6" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <style>{`
          @keyframes yal-fade { 0%,100%{opacity:0.15} 50%{opacity:0.45} }
          @keyframes yal-box  { 0%,100%{opacity:0.4} 50%{opacity:0.9} }
        `}</style>
      </defs>

      <rect width="400" height="240" fill={accent} />
      <rect width="400" height="240" fill="url(#yal-g1)" />
      <rect width="400" height="240" fill="url(#yal-g2)" />

      {/* Layout grid ghost */}
      {[0,1,2,3,4,5].map(i => (
        <rect key={`h${i}`} x="60" y={38 + i * 30} width="280" height="1" fill="white" opacity="0.08" />
      ))}
      {[0,1,2,3].map(i => (
        <rect key={`v${i}`} x={80 + i * 82} y="30" width="1" height="160" fill="white" opacity="0.08" />
      ))}

      {/* Design cards */}
      {[
        { x: 70, y: 42, w: 108, h: 68, d: '0s' },
        { x: 186, y: 42, w: 64, h: 68, d: '0.3s' },
        { x: 258, y: 42, w: 72, h: 30, d: '0.6s' },
        { x: 258, y: 80, w: 72, h: 30, d: '0.9s' },
        { x: 70, y: 118, w: 64, h: 52, d: '1.2s' },
        { x: 142, y: 118, w: 108, h: 52, d: '1.5s' },
        { x: 258, y: 118, w: 72, h: 52, d: '1.8s' },
      ].map(({ x, y, w, h, d }, i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="6" fill="rgba(255,255,255,0.12)"
          stroke="rgba(255,255,255,0.28)" strokeWidth="1"
          style={{ animation: `yal-box 3s ${d} ease-in-out infinite` }} />
      ))}

      {/* Label */}
      <rect x="108" y="186" width="184" height="36" rx="8" fill="rgba(255,255,255,0.14)" />
      <rect x="108" y="186" width="184" height="36" rx="8" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <text x="200" y="201" textAnchor="middle" fill="white" fontSize="9" fontFamily="system-ui" opacity="0.7" letterSpacing="0.08em">40+ SCREENS DESIGNED</text>
      <text x="200" y="215" textAnchor="middle" fill="white" fontSize="10" fontFamily="system-ui" fontWeight="700">UX that respects the art</text>
    </svg>
  )
}

// ─── Spotify Genre Predictor ───────────────────────────────────────────────
// Green mesh · audio waveform bars · "87% accuracy"
export function SpotifyAnimation({ accent }: AnimProps) {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="spo-g1" cx="30%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#4ade80" stopOpacity="0.9" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="spo-g2" cx="80%" cy="75%" r="55%">
          <stop offset="0%" stopColor="#14532d" stopOpacity="0.8" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <style>{`
          @keyframes spo-bar0 { 0%,100%{height:20px;y:100px} 50%{height:54px;y:66px} }
          @keyframes spo-bar1 { 0%,100%{height:36px;y:84px} 50%{height:72px;y:48px} }
          @keyframes spo-bar2 { 0%,100%{height:52px;y:68px} 50%{height:34px;y:86px} }
          @keyframes spo-bar3 { 0%,100%{height:28px;y:92px} 50%{height:60px;y:60px} }
          @keyframes spo-bar4 { 0%,100%{height:44px;y:76px} 50%{height:28px;y:92px} }
          @keyframes spo-bar5 { 0%,100%{height:18px;y:102px} 50%{height:48px;y:72px} }
          @keyframes spo-bar6 { 0%,100%{height:38px;y:82px} 50%{height:66px;y:54px} }
          @keyframes spo-bar7 { 0%,100%{height:24px;y:96px} 50%{height:42px;y:78px} }
        `}</style>
      </defs>

      <rect width="400" height="240" fill={accent} />
      <rect width="400" height="240" fill="url(#spo-g1)" />
      <rect width="400" height="240" fill="url(#spo-g2)" />

      {/* Waveform bars */}
      {[0,1,2,3,4,5,6,7].map(i => {
        const delays = ['0s','0.15s','0.3s','0.45s','0.6s','0.75s','0.9s','1.05s']
        return (
          <rect key={i} x={106 + i * 26} y="84" width="14" height="40" rx="7"
            fill="white" opacity="0.75"
            style={{ animation: `spo-bar${i} 1.6s ${delays[i]} ease-in-out infinite` }} />
        )
      })}

      {/* Stat card */}
      <rect x="130" y="160" width="140" height="50" rx="10" fill="rgba(255,255,255,0.14)" />
      <rect x="130" y="160" width="140" height="50" rx="10" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
      <text x="200" y="181" textAnchor="middle" fill="white" fontSize="24" fontFamily="system-ui" fontWeight="800" letterSpacing="-0.04em">87%</text>
      <text x="200" y="198" textAnchor="middle" fill="white" fontSize="9" fontFamily="system-ui" opacity="0.7">genre prediction accuracy</text>
    </svg>
  )
}

// ─── Mini Search Engine ────────────────────────────────────────────────────
// Orange mesh · magnifier + PageRank graph · "10K pages"
export function SearchEngineAnimation({ accent }: AnimProps) {
  return (
    <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <defs>
        <radialGradient id="se-g1" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#fb923c" stopOpacity="1" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="se-g2" cx="75%" cy="75%" r="55%">
          <stop offset="0%" stopColor="#7c2d12" stopOpacity="0.7" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
        <style>{`
          @keyframes se-spin  { 0%{transform:rotate(0deg)} 100%{transform:rotate(360deg)} }
          @keyframes se-pulse { 0%,100%{opacity:0.4;r:4} 50%{opacity:1;r:5.5} }
          @keyframes se-result { 0%{transform:translateX(-6px);opacity:0} 30%{opacity:1;transform:translateX(0)} 80%{opacity:1} 100%{opacity:0;transform:translateX(6px)} }
        `}</style>
      </defs>

      <rect width="400" height="240" fill={accent} />
      <rect width="400" height="240" fill="url(#se-g1)" />
      <rect width="400" height="240" fill="url(#se-g2)" />

      {/* Magnifier */}
      <g transform="translate(200,95)">
        <circle cx="0" cy="0" r="28" fill="rgba(255,255,255,0.15)" stroke="white" strokeWidth="3" />
        <line x1="20" y1="20" x2="36" y2="36" stroke="white" strokeWidth="3" strokeLinecap="round" />
        {/* Search text inside */}
        <rect x="-16" y="-5" width="32" height="5" rx="2.5" fill="white" opacity="0.6" />
        <rect x="-16" y="4" width="22" height="4" rx="2" fill="white" opacity="0.35" />
      </g>

      {/* Orbiting PageRank nodes */}
      {[0, 72, 144, 216, 288].map((deg, i) => {
        const rad = (deg * Math.PI) / 180
        const cx = 200 + Math.cos(rad) * 60
        const cy = 95 + Math.sin(rad) * 60
        return (
          <circle key={i} cx={cx} cy={cy} r="4" fill="white" opacity="0.4"
            style={{ animation: `se-pulse ${1.8 + i * 0.2}s ${i * 0.3}s ease-in-out infinite` }} />
        )
      })}

      {/* Result rows */}
      {[0, 1, 2].map(i => (
        <g key={i} style={{ animation: `se-result 3s ${i * 0.5}s ease-in-out infinite` }}>
          <rect x="240" y={62 + i * 24} width="90" height="8" rx="4" fill="white" opacity={0.6 - i * 0.12} />
          <rect x="240" y={74 + i * 24} width="60" height="5" rx="2.5" fill="white" opacity={0.3 - i * 0.05} />
        </g>
      ))}

      {/* Label */}
      <rect x="108" y="166" width="184" height="48" rx="10" fill="rgba(255,255,255,0.12)" />
      <rect x="108" y="166" width="184" height="48" rx="10" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <text x="200" y="183" textAnchor="middle" fill="white" fontSize="9" fontFamily="system-ui" opacity="0.7" letterSpacing="0.08em">PAGERANK · 10K+ PAGES</text>
      <text x="200" y="202" textAnchor="middle" fill="white" fontSize="12" fontFamily="system-ui" fontWeight="700">Search from scratch</text>
    </svg>
  )
}
