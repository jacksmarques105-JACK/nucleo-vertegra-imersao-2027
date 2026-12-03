export function CompassBackground() {
  return <div className="intro-compass" aria-hidden="true">
    <svg viewBox="0 0 800 800" fill="none" className="compass-dial">
      <circle cx="400" cy="400" r="360" stroke="currentColor" strokeWidth="2" />
      <circle cx="400" cy="400" r="337" stroke="currentColor" />
      <circle cx="400" cy="400" r="310" stroke="currentColor" strokeWidth="10" strokeDasharray="1 23.35" />
      {Array.from({ length: 16 }, (_, index) => <path key={index} d="M400 55V86" stroke="currentColor" strokeWidth={index % 4 === 0 ? 3 : 1.5} transform={`rotate(${index * 22.5} 400 400)`} />)}
      <path d="M400 117L418 382L683 400L418 418L400 683L382 418L117 400L382 382Z" stroke="currentColor" />
      <circle cx="400" cy="400" r="45" stroke="currentColor" />
      <circle cx="400" cy="400" r="14" fill="currentColor" />
    </svg>
    <div className="compass-needle"><svg viewBox="0 0 800 800" fill="none"><path d="M400 105L423 400L400 480L377 400Z" fill="currentColor" /><path d="M400 105V480L377 400Z" fill="currentColor" fillOpacity=".35" /><circle cx="400" cy="400" r="9" fill="#f7f9f3" /></svg></div>
  </div>;
}
