export function LavaBackground() {
  return <div className="lava-field" aria-hidden="true">
    <svg className="lava-filter-defs" xmlns="http://www.w3.org/2000/svg" width="0" height="0">
      <defs>
        <filter id="hero-lava-merge" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="soft" />
          <feColorMatrix in="soft" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" />
        </filter>
      </defs>
    </svg>
    <div className="lava-fluid">
      <div className="lava-blob lava-blob-a" />
      <div className="lava-blob lava-blob-b" />
      <div className="lava-blob lava-blob-c" />
      <div className="lava-blob lava-blob-d" />
      <div className="lava-blob lava-blob-e" />
      <div className="lava-blob lava-blob-f" />
    </div>
  </div>;
}
