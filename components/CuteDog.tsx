'use client';

interface DogProps {
  className?: string;
  size?: number;
  variant?: 'sitting' | 'reading' | 'thinking' | 'happy' | 'corner';
}

export function CuteDog({ className = '', size = 120, variant = 'sitting' }: DogProps) {
  if (variant === 'corner') {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Corner decorative dog */}
        <ellipse cx="50" cy="62" rx="22" ry="18" fill="#F4A460" />
        <ellipse cx="50" cy="62" rx="18" ry="14" fill="#DEB887" />
        {/* Head */}
        <circle cx="50" cy="42" r="18" fill="#F4A460" />
        <circle cx="50" cy="44" r="14" fill="#DEB887" />
        {/* Ears */}
        <ellipse cx="35" cy="34" rx="8" ry="12" fill="#CD853F" transform="rotate(-15 35 34)" />
        <ellipse cx="65" cy="34" rx="8" ry="12" fill="#CD853F" transform="rotate(15 65 34)" />
        <ellipse cx="35" cy="34" rx="5" ry="9" fill="#F4A460" transform="rotate(-15 35 34)" />
        <ellipse cx="65" cy="34" rx="5" ry="9" fill="#F4A460" transform="rotate(15 65 34)" />
        {/* Eyes */}
        <circle cx="44" cy="40" r="3.5" fill="#3D2B1F" />
        <circle cx="56" cy="40" r="3.5" fill="#3D2B1F" />
        <circle cx="45" cy="39" r="1.2" fill="white" />
        <circle cx="57" cy="39" r="1.2" fill="white" />
        {/* Nose */}
        <ellipse cx="50" cy="47" rx="4" ry="3" fill="#3D2B1F" />
        <ellipse cx="49" cy="46" rx="1.5" ry="1" fill="white" opacity="0.6" />
        {/* Smile */}
        <path d="M45 51 Q50 55 55 51" stroke="#3D2B1F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Tail */}
        <path d="M72 68 Q85 55 80 45" stroke="#F4A460" strokeWidth="6" fill="none" strokeLinecap="round" />
        {/* Stars */}
        <text x="80" y="30" fontSize="10">⭐</text>
        <text x="15" y="25" fontSize="8">✨</text>
      </svg>
    );
  }

  if (variant === 'reading') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 140" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Book */}
        <rect x="25" y="88" width="70" height="42" rx="4" fill="#87CEEB" stroke="#5BA3CC" strokeWidth="1.5" />
        <line x1="60" y1="88" x2="60" y2="130" stroke="#5BA3CC" strokeWidth="1.5" />
        <line x1="30" y1="97" x2="55" y2="97" stroke="#5BA3CC" strokeWidth="1" />
        <line x1="30" y1="104" x2="55" y2="104" stroke="#5BA3CC" strokeWidth="1" />
        <line x1="30" y1="111" x2="55" y2="111" stroke="#5BA3CC" strokeWidth="1" />
        <line x1="65" y1="97" x2="90" y2="97" stroke="#5BA3CC" strokeWidth="1" />
        <line x1="65" y1="104" x2="90" y2="104" stroke="#5BA3CC" strokeWidth="1" />
        {/* Body */}
        <ellipse cx="60" cy="80" rx="24" ry="20" fill="#F4A460" />
        {/* Arms holding book */}
        <path d="M36 82 Q25 92 28 100" stroke="#F4A460" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M84 82 Q95 92 92 100" stroke="#F4A460" strokeWidth="8" fill="none" strokeLinecap="round" />
        {/* Head */}
        <circle cx="60" cy="50" r="24" fill="#F4A460" />
        <circle cx="60" cy="53" r="19" fill="#DEB887" />
        {/* Ears */}
        <ellipse cx="40" cy="40" rx="9" ry="14" fill="#CD853F" transform="rotate(-10 40 40)" />
        <ellipse cx="80" cy="40" rx="9" ry="14" fill="#CD853F" transform="rotate(10 80 40)" />
        <ellipse cx="40" cy="40" rx="6" ry="10" fill="#F4A460" transform="rotate(-10 40 40)" />
        <ellipse cx="80" cy="40" rx="6" ry="10" fill="#F4A460" transform="rotate(10 80 40)" />
        {/* Eyes - looking down at book */}
        <ellipse cx="53" cy="49" rx="4" ry="3" fill="#3D2B1F" />
        <ellipse cx="67" cy="49" rx="4" ry="3" fill="#3D2B1F" />
        <ellipse cx="54" cy="48" rx="1.5" ry="1" fill="white" />
        <ellipse cx="68" cy="48" rx="1.5" ry="1" fill="white" />
        {/* Nose */}
        <ellipse cx="60" cy="57" rx="4.5" ry="3.5" fill="#3D2B1F" />
        <ellipse cx="59" cy="56" rx="1.5" ry="1" fill="white" opacity="0.6" />
        {/* Smile */}
        <path d="M54 62 Q60 67 66 62" stroke="#3D2B1F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Glasses */}
        <circle cx="53" cy="49" r="6" fill="none" stroke="#8B6914" strokeWidth="1.5" />
        <circle cx="67" cy="49" r="6" fill="none" stroke="#8B6914" strokeWidth="1.5" />
        <line x1="59" y1="49" x2="61" y2="49" stroke="#8B6914" strokeWidth="1.5" />
        <line x1="40" y1="46" x2="47" y2="47" stroke="#8B6914" strokeWidth="1.5" />
        <line x1="73" y1="47" x2="80" y2="46" stroke="#8B6914" strokeWidth="1.5" />
        {/* Sparkles */}
        <text x="90" y="45" fontSize="14">💡</text>
      </svg>
    );
  }

  if (variant === 'thinking') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 120" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Thought bubble */}
        <circle cx="88" cy="28" r="3" fill="white" stroke="#B0D4F1" strokeWidth="1" />
        <circle cx="94" cy="20" r="5" fill="white" stroke="#B0D4F1" strokeWidth="1" />
        <circle cx="103" cy="15" r="9" fill="white" stroke="#B0D4F1" strokeWidth="1.5" />
        <text x="99" y="18" fontSize="9" textAnchor="middle">?</text>
        {/* Body */}
        <ellipse cx="55" cy="88" rx="26" ry="22" fill="#F4A460" />
        {/* Head */}
        <circle cx="55" cy="58" r="26" fill="#F4A460" />
        <circle cx="55" cy="61" r="21" fill="#DEB887" />
        {/* Ears */}
        <ellipse cx="33" cy="47" rx="10" ry="15" fill="#CD853F" transform="rotate(-15 33 47)" />
        <ellipse cx="77" cy="47" rx="10" ry="15" fill="#CD853F" transform="rotate(15 77 47)" />
        <ellipse cx="33" cy="47" rx="7" ry="11" fill="#F4A460" transform="rotate(-15 33 47)" />
        <ellipse cx="77" cy="47" rx="7" ry="11" fill="#F4A460" transform="rotate(15 77 47)" />
        {/* Eyes - one raised */}
        <circle cx="47" cy="55" r="4" fill="#3D2B1F" />
        <circle cx="63" cy="53" r="4" fill="#3D2B1F" />
        <circle cx="48" cy="54" r="1.5" fill="white" />
        <circle cx="64" cy="52" r="1.5" fill="white" />
        {/* Raised eyebrow */}
        <path d="M60 47 Q65 44 70 46" stroke="#3D2B1F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M43 49 Q47 48 51 49" stroke="#3D2B1F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Nose */}
        <ellipse cx="55" cy="64" rx="5" ry="4" fill="#3D2B1F" />
        <ellipse cx="54" cy="63" rx="2" ry="1.2" fill="white" opacity="0.6" />
        {/* Slight smile */}
        <path d="M50 69 Q55 72 62 70" stroke="#3D2B1F" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Paw on chin */}
        <ellipse cx="55" cy="78" rx="10" ry="7" fill="#F4A460" />
        <circle cx="50" cy="74" r="3" fill="#DEB887" />
        <circle cx="55" cy="73" r="3" fill="#DEB887" />
        <circle cx="60" cy="74" r="3" fill="#DEB887" />
      </svg>
    );
  }

  if (variant === 'happy') {
    return (
      <svg width={size} height={size} viewBox="0 0 120 130" className={className} xmlns="http://www.w3.org/2000/svg">
        {/* Stars/sparkles around happy dog */}
        <text x="10" y="30" fontSize="14">⭐</text>
        <text x="95" y="25" fontSize="12">✨</text>
        <text x="100" y="70" fontSize="10">🌟</text>
        {/* Body */}
        <ellipse cx="60" cy="100" rx="28" ry="24" fill="#F4A460" />
        {/* Tail wagging */}
        <path d="M88 95 Q105 75 98 60" stroke="#F4A460" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M88 95 Q110 80 105 65" stroke="#DEB887" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.5" />
        {/* Head */}
        <circle cx="60" cy="60" r="28" fill="#F4A460" />
        <circle cx="60" cy="63" r="22" fill="#DEB887" />
        {/* Ears - perked up happy */}
        <ellipse cx="37" cy="42" rx="10" ry="16" fill="#CD853F" transform="rotate(-20 37 42)" />
        <ellipse cx="83" cy="42" rx="10" ry="16" fill="#CD853F" transform="rotate(20 83 42)" />
        <ellipse cx="37" cy="42" rx="7" ry="12" fill="#F4A460" transform="rotate(-20 37 42)" />
        <ellipse cx="83" cy="42" rx="7" ry="12" fill="#F4A460" transform="rotate(20 83 42)" />
        {/* Happy eyes - curved */}
        <path d="M49 56 Q52 52 55 56" stroke="#3D2B1F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M65 56 Q68 52 71 56" stroke="#3D2B1F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        {/* Blush */}
        <ellipse cx="44" cy="63" rx="7" ry="5" fill="#FFB6C1" opacity="0.6" />
        <ellipse cx="76" cy="63" rx="7" ry="5" fill="#FFB6C1" opacity="0.6" />
        {/* Nose */}
        <ellipse cx="60" cy="68" rx="5" ry="4" fill="#3D2B1F" />
        <ellipse cx="59" cy="67" rx="2" ry="1.2" fill="white" opacity="0.6" />
        {/* Big smile with tongue */}
        <path d="M50 74 Q60 84 70 74" stroke="#3D2B1F" strokeWidth="2" fill="#FFB6C1" strokeLinecap="round" />
        <ellipse cx="60" cy="80" rx="6" ry="4" fill="#FF9CAC" />
        {/* Front paws raised */}
        <path d="M40 105 Q28 90 30 78" stroke="#F4A460" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M80 105 Q92 90 90 78" stroke="#F4A460" strokeWidth="10" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  // Default: sitting dog
  return (
    <svg width={size} height={size} viewBox="0 0 120 140" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="60" cy="105" rx="30" ry="28" fill="#F4A460" />
      <ellipse cx="60" cy="105" rx="22" ry="20" fill="#DEB887" />
      {/* Back legs/feet */}
      <ellipse cx="38" cy="128" rx="12" ry="7" fill="#CD853F" />
      <ellipse cx="82" cy="128" rx="12" ry="7" fill="#CD853F" />
      {/* Tail */}
      <path d="M90 100 Q110 82 102 68" stroke="#F4A460" strokeWidth="9" fill="none" strokeLinecap="round" />
      {/* Head */}
      <circle cx="60" cy="62" r="28" fill="#F4A460" />
      <circle cx="60" cy="65" r="22" fill="#DEB887" />
      {/* Ears */}
      <ellipse cx="37" cy="50" rx="10" ry="16" fill="#CD853F" transform="rotate(-15 37 50)" />
      <ellipse cx="83" cy="50" rx="10" ry="16" fill="#CD853F" transform="rotate(15 83 50)" />
      <ellipse cx="37" cy="50" rx="7" ry="12" fill="#F4A460" transform="rotate(-15 37 50)" />
      <ellipse cx="83" cy="50" rx="7" ry="12" fill="#F4A460" transform="rotate(15 83 50)" />
      {/* Eyes */}
      <circle cx="51" cy="58" r="5" fill="#3D2B1F" />
      <circle cx="69" cy="58" r="5" fill="#3D2B1F" />
      <circle cx="52.5" cy="56.5" r="2" fill="white" />
      <circle cx="70.5" cy="56.5" r="2" fill="white" />
      {/* Nose */}
      <ellipse cx="60" cy="68" rx="5.5" ry="4.5" fill="#3D2B1F" />
      <ellipse cx="59" cy="67" rx="2" ry="1.2" fill="white" opacity="0.6" />
      {/* Smile */}
      <path d="M53 73 Q60 79 67 73" stroke="#3D2B1F" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Blush */}
      <ellipse cx="43" cy="67" rx="7" ry="5" fill="#FFB6C1" opacity="0.5" />
      <ellipse cx="77" cy="67" rx="7" ry="5" fill="#FFB6C1" opacity="0.5" />
      {/* Front paws */}
      <ellipse cx="43" cy="122" rx="10" ry="7" fill="#F4A460" />
      <ellipse cx="77" cy="122" rx="10" ry="7" fill="#F4A460" />
      <ellipse cx="43" cy="122" rx="7" ry="5" fill="#DEB887" />
      <ellipse cx="77" cy="122" rx="7" ry="5" fill="#DEB887" />
    </svg>
  );
}
