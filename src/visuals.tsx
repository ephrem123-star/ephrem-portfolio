const waves = Array.from({ length: 19 }, (_, row) =>
  Array.from({ length: 41 }, (_, col) => {
    const x = col * 17 - 50 + row * 2
    const hill = Math.sin(col * .22 + row * .21) * 30 + Math.sin(col * .36 - row * .25) * 19
    return [x, 185 + row * 11 + hill * (1 + row * .024)]
  }),
)

export function DataLandscape() {
  return <svg viewBox="0 0 600 460" fill="none" aria-hidden="true" className="absolute inset-0 size-full text-blue-400" preserveAspectRatio="xMidYMid slice">
    <defs>
      <radialGradient id="wireFade"><stop stopColor="white"/><stop offset=".7" stopColor="white" stopOpacity=".65"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient>
      <mask id="wireMask"><ellipse cx="310" cy="263" rx="378" ry="221" fill="url(#wireFade)"/></mask>
    </defs>
    <g mask="url(#wireMask)" stroke="currentColor" strokeWidth="1">
      {waves.map((line, i) => <polyline key={i} points={line.map(p => p.join(',')).join(' ')} opacity={.31 + i * .014}/>)}
      {waves[0].map((_, i) => <polyline key={i} points={waves.map(line => line[i].join(',')).join(' ')} opacity=".33"/>)}
    </g>
    <g stroke="currentColor" strokeOpacity=".28"><circle cx="300" cy="204" r="173" strokeDasharray="2 7"/><circle cx="300" cy="204" r="187" strokeOpacity=".13"/><path d="M41 125h49l30-30h47M434 107h58l17 20h50M57 390h49l16-23h45M440 366h43l26 24h54"/></g>
    <g fill="#54dcff"><circle cx="90" cy="125" r="3"/><circle cx="509" cy="127" r="3"/><circle cx="106" cy="390" r="3"/><circle cx="509" cy="390" r="3"/></g>
  </svg>
}

const drawings: Record<string, { label: string; color: string; background: string; draw: () => React.ReactNode }> = {
  maize: {
    label: 'Illustration for Automated Maize Leaf Disease Classification with a conceptual heatmap overlay',
    color: '#99e8a5', background: '#102a25',
    draw: () => <>
      <defs><radialGradient id="leafHeat"><stop stopColor="#fde047"/><stop offset=".43" stopColor="#fb923c" stopOpacity=".9"/><stop offset="1" stopColor="#e34a98" stopOpacity="0"/></radialGradient><linearGradient id="leafInk"><stop stopColor="#123d27"/><stop offset="1" stopColor="#69bf64"/></linearGradient></defs>
      <path d="M158 173c26-47 38-101 99-115 37-8 81 0 103-34-8 63-40 121-111 124-37 2-66 7-91 25Z" stroke="currentColor" fill="url(#leafInk)"/>
      <path d="M155 175c56-58 118-58 185-130m-135 91 23-43m-6 34 39 1m-16-15 23-33m-5 23 40-7m-12-8 8-20" stroke="currentColor" strokeOpacity=".7"/>
      <ellipse cx="270" cy="102" rx="37" ry="27" fill="url(#leafHeat)"/><ellipse cx="312" cy="79" rx="23" ry="17" fill="url(#leafHeat)"/>
      <path d="M173 60V43h17m147 0h17v17m0 82v17h-17m-147 0h-17v-17" stroke="#d5f5e0" strokeOpacity=".68"/>
      <path d="M309 106h62l25-19h42" stroke="currentColor" strokeDasharray="4 4"/><circle cx="308" cy="106" r="4" stroke="currentColor"/>
    </>,
  },
  fertilizer: {
    label: 'Illustrated seedling and soil layers with nitrogen, phosphorus, and potassium markers',
    color: '#a7ecb1', background: '#152e28',
    draw: () => <>
      <path d="m111 135 146-42 150 42-148 48z" fill="#1b563e" stroke="currentColor"/>
      <path d="m111 135 148 48 148-48v16l-148 49-148-49Z" fill="#654636" stroke="#a88362"/>
      <path d="M258 142V58m0 45c-39 1-55-20-61-39 30 0 48 9 61 31m0-12c9-26 28-38 57-38-5 25-26 41-57 43" fill="#4cae73" stroke="currentColor" strokeWidth="2"/>
      {[['N', 141, 74], ['P', 368, 61], ['K', 404, 105]].map(([text,x,y]) => <g key={text} transform={`translate(${x} ${y})`}><circle r="15" fill="#173c33" stroke="currentColor"/><text textAnchor="middle" y="5" fill="currentColor" fontSize="13" fontFamily="monospace">{text}</text></g>)}
    </>,
  },
  bigmart: {
    label: 'Illustrative retail analytics graphic with a trend line and bars, not a dashboard screenshot',
    color: '#8dd5ff', background: '#142742',
    draw: () => <>
      <path d="M110 39v122h290M110 132h290M110 104h290M110 76h290M110 48h290" stroke="currentColor" strokeOpacity=".26"/>
      {[38, 58, 44, 76, 54, 91, 78, 108].map((h,i) => <rect key={i} x={128+i*32} y={161-h} width="17" height={h} rx="3" fill="#4286f7" fillOpacity={.25 + i*.065}/>)}
      <path d="m136 114 32-24 32 11 32-34 32 16 32-38 32 14 32-25" stroke="#89ecff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      {[[136,114],[168,90],[200,101],[232,67],[264,83],[296,45],[328,59],[360,34]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="3.5" fill="#c7f5ff"/>)}
    </>,
  },
  nexacart: {
    label: 'Isometric illustration of an e-commerce cart connected to product inventory',
    color: '#b8bbff', background: '#222546',
    draw: () => <>
      <path d="m135 137 119-57 129 58-126 56z" fill="#292e5d" stroke="currentColor" strokeOpacity=".44"/>
      <path d="M186 55h32l15 73h76l21-52H224m10 49-8 18h83m-66-47h76m-76 15h70m-50-34 5 53m19-53-2 53m23-53-8 53" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round"/>
      <circle cx="244" cy="151" r="7" stroke="#d9d5ff" strokeWidth="3"/><circle cx="301" cy="151" r="7" stroke="#d9d5ff" strokeWidth="3"/>
      <path d="m339 39 23-12 23 12v25l-23 13-23-13zm0 0 23 12 23-12m-23 12v26M125 78l18-9 18 9v19l-18 10-18-10zm0 0 18 10 18-10m-18 10v19" stroke="currentColor" fill="#363c6f"/>
      <path d="M161 88h42m122-15 15-12" stroke="currentColor" strokeDasharray="3 5"/>
    </>,
  },
  anomaly: { label: 'Illustrative waveform with an anomaly marker', color: '#8dd5ff', background: '#152740', draw: () => <><path d="M82 102h336" stroke="currentColor" strokeOpacity=".3"/><path d="m82 102 30-14 26 24 31-22 32 18 25-13 27 4 26-44 17 91 22-57 28 29 25-21 47 5" stroke="currentColor" strokeWidth="3"/><circle cx="279" cy="55" r="9" stroke="#fff3ba"/></> },
  loan: { label: 'Illustrative classification decision tree', color: '#a5e9ba', background: '#172d2b', draw: () => <><path d="M250 49v33m0 0-82 45m82-45 82 45m-164 0-47 25m47-25 47 25m117-25-47 25m47-25 47 25" stroke="currentColor" strokeWidth="2"/>{[[250,49],[168,127],[332,127],[121,152],[215,152],[285,152],[379,152]].map(([x,y])=><circle key={x} cx={x} cy={y} r="7" fill="currentColor"/>)}</> },
  mnist: { label: 'Illustrative pixels forming a handwritten-style digit', color: '#b9bafa', background: '#232648', draw: () => <g fill="currentColor">{['11111','00001','00010','00100','01000','01000'].flatMap((row,y)=>[...row].map((v,x)=><rect key={`${x}-${y}`} x={195+x*23} y={33+y*23} width="19" height="19" rx="2" opacity={v==='1' ? .88 : .11}/>))}</g> },
  churn: { label: 'Illustrated threshold and scattered points, not actual telecom data', color: '#7ee3f0', background: '#152c3e', draw: () => <><path d="M109 43v120h286m-14-111-251 101" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5"/>{[[144,93],[166,104],[197,89],[209,57],[233,84],[245,62],[248,115],[267,132],[284,122],[309,89],[328,105],[356,84]].map(([x,y],i)=><circle key={x} cx={x} cy={y} r="5" fill={i<6 ? '#7ee3f0' : '#b8afff'}/>)}</> },
}

export function ProjectVisual({ id, compact }: { id: string; compact: boolean }) {
  const art = drawings[id]
  return <figure className={`relative overflow-hidden border-b border-edge ${compact ? 'h-28' : 'h-52 sm:h-56'}`} style={{ color: art.color, background: `radial-gradient(ellipse at 58% 38%, ${art.background}, #0c1425 91%)` }}>
    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,#779bd91c_1px,transparent_1px),linear-gradient(to_bottom,#779bd91c_1px,transparent_1px)] bg-size-[28px_28px] mask-[radial-gradient(ellipse,black,transparent_95%)]"/>
    <svg role="img" aria-label={art.label} viewBox="0 0 500 218" className="absolute inset-0 size-full" fill="none">{art.draw()}</svg>
  </figure>
}
