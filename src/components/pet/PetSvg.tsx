import type { AccessorySlot, PetSpecies } from "@/lib/types";

interface PetSvgProps {
  species: PetSpecies;
  equipped?: Partial<Record<AccessorySlot, string | null>>;
  className?: string;
}

const PALETTE: Record<PetSpecies, { body: string; belly: string; inner: string; dark: string; cheek: string }> = {
  cat: { body: "#e8d6c3", belly: "#f7eee5", inner: "#f2b8b5", dark: "#5f4d42", cheek: "#f4b6b0" },
  fox: { body: "#f2b289", belly: "#fff4ea", inner: "#fde3d0", dark: "#6b4029", cheek: "#f6a48c" },
  owl: { body: "#cbbde6", belly: "#f1ebfa", inner: "#e1d7f2", dark: "#43395a", cheek: "#e7b9d6" },
  bear: { body: "#c9a88c", belly: "#efe0cf", inner: "#e0c3a7", dark: "#4f3c2f", cheek: "#e9a9a0" },
};

const NAMES: Record<PetSpecies, string> = {
  cat: "Kot",
  fox: "Lis",
  owl: "Sowa",
  bear: "Miś",
};

export function PetSvg({ species, equipped = {}, className }: PetSvgProps) {
  const p = PALETTE[species];
  const isOwl = species === "owl";
  const isBear = species === "bear";
  const isFox = species === "fox";
  const isCat = species === "cat";

  const headRx = isOwl ? 56 : 54;
  const headRy = isOwl ? 50 : 46;
  const headCy = isOwl ? 94 : 92;

  const eyeY = isOwl ? 90 : 90;

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`Zwierzak: ${NAMES[species]}`}>
      <ellipse cx="100" cy="190" rx="58" ry="8" fill="rgba(40,60,50,0.12)" />

      {isFox && (
        <g>
          <path d="M146 152 Q188 130 182 164 Q178 184 146 172 Z" fill={p.body} />
          <ellipse cx="180" cy="158" rx="7" ry="9" fill={p.belly} />
        </g>
      )}

      {/* Uszy */}
      {isBear ? (
        <g>
          <circle cx="60" cy="58" r="18" fill={p.body} />
          <circle cx="140" cy="58" r="18" fill={p.body} />
          <circle cx="60" cy="60" r="9" fill={p.inner} />
          <circle cx="140" cy="60" r="9" fill={p.inner} />
        </g>
      ) : isOwl ? (
        <g>
          <path d="M58 68 L50 24 L90 56 Z" fill={p.body} />
          <path d="M142 68 L150 24 L110 56 Z" fill={p.body} />
        </g>
      ) : (
        <g>
          <path d={isFox ? "M50 76 L46 18 L94 52 Z" : "M54 74 L56 22 L94 52 Z"} fill={p.body} />
          <path d={isFox ? "M150 76 L154 18 L106 52 Z" : "M146 74 L144 22 L106 52 Z"} fill={p.body} />
          <path d={isFox ? "M59 68 L56 36 L82 54 Z" : "M62 66 L63 36 L84 53 Z"} fill={p.inner} />
          <path d={isFox ? "M141 68 L144 36 L118 54 Z" : "M138 66 L137 36 L116 53 Z"} fill={p.inner} />
        </g>
      )}

      {/* Głowa */}
      <ellipse cx="100" cy={headCy} rx={headRx} ry={headRy} fill={p.body} />

      {/* Pyszczek */}
      {isBear && <ellipse cx="100" cy="108" rx="20" ry="15" fill={p.belly} />}
      {isFox && <ellipse cx="100" cy="110" rx="24" ry="15" fill={p.belly} />}

      {/* Tułów i kończyny */}
      <ellipse cx="100" cy="150" rx={isOwl ? 50 : 46} ry={isOwl ? 42 : 38} fill={p.body} />
      <ellipse cx="58" cy="152" rx="11" ry="18" fill={p.body} />
      <ellipse cx="142" cy="152" rx="11" ry="18" fill={p.body} />
      <ellipse cx="78" cy="184" rx={isBear ? 16 : 14} ry="8" fill={p.body} />
      <ellipse cx="122" cy="184" rx={isBear ? 16 : 14} ry="8" fill={p.body} />
      <ellipse cx="100" cy="158" rx={isOwl ? 30 : 28} ry={isOwl ? 30 : 24} fill={p.belly} />

      {/* Bluza */}
      {equipped.body === "hoodie" && (
        <g>
          <path d="M54 136 Q100 152 146 136 L154 186 Q100 200 46 186 Z" fill="#8fb3c9" />
          <path d="M84 172 Q100 168 116 172" stroke="#6f97ae" strokeWidth="2" fill="none" />
          <line x1="92" y1="146" x2="90" y2="162" stroke="#f4f7fa" strokeWidth="2" strokeLinecap="round" />
          <line x1="108" y1="146" x2="110" y2="162" stroke="#f4f7fa" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {/* Twarz */}
      {isOwl ? (
        <g>
          <circle cx="82" cy={eyeY} r="16" fill={p.belly} stroke={p.dark} strokeWidth="2" />
          <circle cx="118" cy={eyeY} r="16" fill={p.belly} stroke={p.dark} strokeWidth="2" />
          <circle cx="82" cy={eyeY + 1} r="7" fill={p.dark} />
          <circle cx="118" cy={eyeY + 1} r="7" fill={p.dark} />
          <circle cx="84" cy={eyeY - 2} r="2.5" fill="#ffffff" />
          <circle cx="120" cy={eyeY - 2} r="2.5" fill="#ffffff" />
          <path d="M94 100 L106 100 L100 111 Z" fill="#e9b872" />
        </g>
      ) : (
        <g>
          <circle cx="80" cy={eyeY} r="6" fill={p.dark} />
          <circle cx="120" cy={eyeY} r="6" fill={p.dark} />
          <circle cx="82" cy={eyeY - 2} r="2" fill="#ffffff" />
          <circle cx="122" cy={eyeY - 2} r="2" fill="#ffffff" />
          <circle cx="68" cy="106" r="6" fill={p.cheek} opacity="0.6" />
          <circle cx="132" cy="106" r="6" fill={p.cheek} opacity="0.6" />
          {isCat && <path d="M96 102 L104 102 L100 107 Z" fill={p.cheek} />}
          {isFox && <ellipse cx="100" cy="104" rx="4" ry="3" fill={p.dark} />}
          {isBear && <ellipse cx="100" cy="102" rx="6" ry="4.5" fill={p.dark} />}
          <path d="M93 112 Q100 119 107 112" stroke={p.dark} strokeWidth="2" fill="none" strokeLinecap="round" />
          {isCat && (
            <g stroke={p.dark} strokeWidth="1.5" opacity="0.5" strokeLinecap="round">
              <line x1="50" y1="104" x2="72" y2="100" />
              <line x1="50" y1="112" x2="72" y2="110" />
              <line x1="150" y1="104" x2="128" y2="100" />
              <line x1="150" y1="112" x2="128" y2="110" />
            </g>
          )}
        </g>
      )}

      {/* Okulary */}
      {equipped.face === "glasses" && (
        <g stroke="#34403a" strokeWidth="3" fill="rgba(255,255,255,0.25)">
          <circle cx="80" cy="90" r="13" />
          <circle cx="120" cy="90" r="13" />
          <path d="M93 90 Q100 86 107 90" fill="none" />
          <line x1="67" y1="88" x2="58" y2="84" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="133" y1="88" x2="142" y2="84" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}

      {/* Szalik */}
      {equipped.neck === "scarf" && (
        <g>
          <path d="M62 126 Q100 142 138 126 L140 142 Q100 158 60 142 Z" fill="#e69a84" />
          <path d="M66 134 Q100 150 134 134" stroke="#f7d3c3" strokeWidth="3" fill="none" opacity="0.7" />
          <path d="M114 150 L128 150 L134 178 L118 180 Z" fill="#e69a84" />
          <path d="M118 162 L130 162" stroke="#f7d3c3" strokeWidth="2" />
        </g>
      )}

      {/* Nakrycia głowy i dodatki */}
      {equipped.head === "beanie" && (
        <g>
          <path d="M46 74 Q46 34 100 32 Q154 34 154 74 Q100 62 46 74 Z" fill="#9cc4b0" />
          <path d="M50 58 Q100 46 150 58" stroke="#7fae98" strokeWidth="5" fill="none" />
          <circle cx="100" cy="30" r="10" fill="#f7f3ee" />
        </g>
      )}
      {equipped.head === "crown" && (
        <g>
          <path
            d="M68 56 L72 22 L88 40 L100 14 L112 40 L128 22 L132 56 Z"
            fill="#f2cf7a"
            stroke="#d6a84c"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="100" cy="40" r="4" fill="#e88f8f" />
        </g>
      )}
      {equipped.head === "bow" && (
        <g>
          <path d="M126 52 L142 60 L126 68 Z" fill="#f3a6b8" />
          <path d="M158 52 L142 60 L158 68 Z" fill="#f3a6b8" />
          <circle cx="142" cy="60" r="4" fill="#e5879f" />
        </g>
      )}
    </svg>
  );
}
