export default function Mascot() {
  return (
    <a className="mascot" href="#contact" aria-label="Say hello and go to the contact section">
      <span className="mascot-bubble">Hi! Let&apos;s talk</span>
      <svg className="mascot-svg" viewBox="0 0 120 120" role="img" aria-label="Cute robot assistant waving hello">
        <line x1="60" y1="14" x2="60" y2="26" stroke="#b08d57" strokeWidth="4" strokeLinecap="round" />
        <circle className="mascot-antenna" cx="60" cy="11" r="6" fill="#e8cf9f" stroke="#b08d57" strokeWidth="2" />
        <rect x="24" y="26" width="72" height="56" rx="20" fill="#0b1f3a" />
        <rect x="33" y="35" width="54" height="38" rx="14" fill="#fdf6e9" />
        <ellipse className="mascot-eye" cx="50" cy="52" rx="5" ry="7" fill="#0b1f3a" />
        <ellipse className="mascot-eye" cx="70" cy="52" rx="5" ry="7" fill="#0b1f3a" />
        <circle cx="42" cy="62" r="4" fill="#f4b8c1" opacity="0.85" />
        <circle cx="78" cy="62" r="4" fill="#f4b8c1" opacity="0.85" />
        <path d="M52 63 Q60 70 68 63" fill="none" stroke="#0b1f3a" strokeWidth="3" strokeLinecap="round" />
        <rect x="42" y="84" width="36" height="22" rx="9" fill="#16365e" />
        <circle cx="60" cy="95" r="5" fill="#e8cf9f" />
        <path d="M42 92 Q30 96 27 104" fill="none" stroke="#16365e" strokeWidth="7" strokeLinecap="round" />
        <g className="mascot-arm">
          <path d="M78 90 Q92 82 95 68" fill="none" stroke="#16365e" strokeWidth="7" strokeLinecap="round" />
          <circle cx="96" cy="65" r="6" fill="#e8cf9f" stroke="#b08d57" strokeWidth="2" />
        </g>
        <ellipse cx="50" cy="110" rx="8" ry="4" fill="#0b1f3a" />
        <ellipse cx="70" cy="110" rx="8" ry="4" fill="#0b1f3a" />
      </svg>
    </a>
  );
}
