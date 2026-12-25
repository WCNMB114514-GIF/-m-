export function Mask({ face }: { face: string }) {
  if (face === "smith") return <Smith />;
  if (face === "mystery") return <Mystery />;
  return <Belial angry={face === "belial-angry"} />;
}

function Belial({ angry }: { angry: boolean }) {
  return (
    <svg viewBox="0 0 300 420" className="mask-svg" aria-hidden>
      <rect width="300" height="420" fill="var(--color-ink)" />
      <path d="M40 70 C80 10 220 10 260 70 L250 250 C200 200 100 200 50 250 Z" fill="#140e14" />
      <path d="M150 20 C170 80 190 40 210 110" stroke="var(--color-vermilion)" strokeWidth="8" fill="none" />
      <ellipse cx="150" cy="210" rx="78" ry="96" fill="var(--color-parchment)" />
      <path d="M72 250 C70 340 90 400 150 410 C210 400 230 340 228 250" fill="#16141c" />
      <path d="M90 300 H210" stroke="var(--color-gold)" strokeWidth="3" />
      <path d="M110 330 H190" stroke="var(--color-gold)" strokeWidth="2" />
      <circle cx="118" cy="200" r="8" fill="var(--color-vermilion)" />
      <circle cx="182" cy="200" r="8" fill="var(--color-vermilion)" />
      {angry ? (
        <path d="M100 176 L136 190 M164 190 L200 176" stroke="var(--color-inktext)" strokeWidth="4" />
      ) : (
        <path d="M104 184 L134 176 M166 176 L196 184" stroke="var(--color-inktext)" strokeWidth="4" />
      )}
      <path
        d={angry ? "M120 250 Q150 236 180 250" : "M118 246 Q150 270 182 246"}
        stroke="var(--color-vermilion)"
        strokeWidth="4"
        fill="none"
      />
      <path d="M150 40 L158 70 L150 64 L142 70 Z" fill="var(--color-gold)" />
    </svg>
  );
}

function Smith() {
  return (
    <svg viewBox="0 0 300 420" className="mask-svg" aria-hidden>
      <rect width="300" height="420" fill="#2a2118" />
      <ellipse cx="150" cy="190" rx="84" ry="96" fill="var(--color-parchment-deep)" />
      <path d="M70 170 Q150 40 230 170 Q210 80 150 70 Q90 80 70 170" fill="#3a3028" />
      <path d="M78 230 Q150 340 222 230 Q200 310 150 330 Q100 310 78 230" fill="#d7c4a4" />
      <rect x="70" y="300" width="160" height="120" fill="#3a2a22" />
      <path d="M70 300 H230" stroke="var(--color-gold)" strokeWidth="6" />
      <circle cx="118" cy="190" r="5" fill="var(--color-ink)" />
      <circle cx="182" cy="190" r="5" fill="var(--color-ink)" />
      <path d="M128 240 Q150 252 172 240" stroke="var(--color-vermilion)" strokeWidth="3" fill="none" />
    </svg>
  );
}

function Mystery() {
  return (
    <svg viewBox="0 0 300 420" className="mask-svg" aria-hidden>
      <rect width="300" height="420" fill="var(--color-ink)" />
      <path d="M40 200 L150 40 L260 200 L230 400 L70 400 Z" fill="#141820" />
      <path d="M150 70 L210 190 L150 250 L90 190 Z" fill="none" stroke="var(--color-gold)" strokeWidth="3" />
      <path d="M150 120 L186 176 L150 210 L114 176 Z" fill="var(--color-vermilion)" />
      <path d="M70 400 L150 250 L230 400" stroke="var(--color-gold)" strokeWidth="2" fill="none" />
    </svg>
  );
}
