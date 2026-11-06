// A flat Lagos silhouette behind the hero: Marina high-rises, a church spire, palm trees,
// the cable-stayed Lekki-Ikoyi Link Bridge and the long low run of Third Mainland.
// Plus the road the danfo idles on, whose lane markings slide past (paused on the calm ride).
export default function LagosSkyline() {
  const towers = [
    [40, 70], [90, 120], [130, 90], [175, 150], [225, 80], [262, 110], [300, 170], [350, 95],
    [395, 130], [440, 75], [600, 60], [640, 100], [690, 140], [735, 85], [780, 115], [1260, 90], [1300, 130], [1345, 70], [1390, 105],
  ]
  return (
    <div className="lagos" aria-hidden="true">
      <svg className="lagos-sky" viewBox="0 0 1440 220" preserveAspectRatio="xMidYMax slice">
        <g fill="currentColor">
          {towers.map(([x, h], i) => (
            <g key={i}>
              <rect x={x} y={220 - h} width={i % 3 === 0 ? 34 : 26} height={h} rx="2" />
              {i % 4 === 1 && <rect x={x + 10} y={220 - h - 18} width="4" height="18" />}
            </g>
          ))}
          {/* church spire */}
          <path d="M505 220V140l14-40 14 40v80z" />
          <rect x="517" y="78" width="4" height="22" />
          {/* palms */}
          {[560, 830, 1220].map((x) => (
            <g key={x}>
              <path d={`M${x} 220c2-30 4-55 10-80`} stroke="currentColor" strokeWidth="5" fill="none" />
              <path d={`M${x + 10} 140c-20-10-36-6-48 6M${x + 10} 140c18-12 34-10 46 2M${x + 10} 140c-6-18-20-26-34-28M${x + 10} 140c8-18 22-24 36-24`} stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
            </g>
          ))}
          {/* Lekki-Ikoyi Link Bridge: one tall pylon with fanned cables */}
          <rect x="1008" y="40" width="10" height="180" />
          {[-150, -110, -70, -35, 35, 70, 110, 150].map((d) => (
            <path key={d} d={`M1013 ${46 + Math.abs(d) * 0.1}L${1013 + d * 1.1} 190`} stroke="currentColor" strokeWidth="2" />
          ))}
          <rect x="840" y="188" width="346" height="8" />
          {/* Third Mainland: long, low, on legs */}
          <rect x="1180" y="198" width="260" height="6" />
          {[1200, 1240, 1280, 1320, 1360, 1400].map((x) => <rect key={x} x={x} y="204" width="5" height="16" />)}
        </g>
      </svg>
      <div className="lagos-road">
        <span className="lagos-lane" />
      </div>
    </div>
  )
}
