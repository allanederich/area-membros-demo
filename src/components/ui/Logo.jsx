// Marca de exemplo (demo) — quadrado arredondado com uma seta pra cima (subir),
// no idioma visual do símbolo Breeze (rounded square + recorte).
export default function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <rect width="100" height="100" rx="24" fill="#0a0a0a" />
      <path
        d="M50 26 L72 54 H58 V74 H42 V54 H28 Z"
        fill="#0ea5e9"
      />
    </svg>
  );
}
