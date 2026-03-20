export const COLOR_PALETTES = {
  jacket: [
    '#1a1a2e','#0d1b2a','#1b2838','#2c3e50','#4a4a4a','#6b6b6b',
    '#f5f5f5','#ffffff','#1e3a5f','#0a2340','#1a1035',
    '#2d1b33','#5a1a1a','#3b1f0a','#8B7355','#6B4226',
    '#2f4f4f','#1a3a2a','#003333','#2e4a1e','#b8860b',
    '#4a3000','#7a5c00','#556B2F','#8B4513','#A0522D',
  ],
  shirt: [
    '#ffffff','#f5f5f5','#e8e8e8','#d0d0d0','#c0c0c0','#87CEEB',
    '#7ec8e3','#1e3a8a','#FF9EBC','#FFB6C1','#FF69B4',
    '#DDA0DD','#BA55D3','#FFD700','#ADFF2F',
    '#00FA9A','#00CED1','#4682B4','#191970','#800020',
    '#a09070','#e8d5b7','#fff8e7','#ffe4b5',
  ],
  pant: [
    '#1a1a2e','#2c3e50','#0d0d0d','#1a1a1a','#2d2d2d','#4a4a4a',
    '#1e3a5f','#2f4f4f','#5a3e00','#6B4226','#3b1f0a',
    '#808080','#a0a0a0','#c0c0c0','#f5f5f5','#ffffff',
    '#8B4513','#556B2F','#2c3e50','#34495e',
  ],
  tie: [
    '#1e3a8a','#0a2340','#2c3e50','#800020','#8B0000',
    '#4a0000','#2d1b33','#1a0a3d','#004d00','#2d4a00',
    '#b8860b','#d4a843','#000000','#333333','#555555',
    '#cc0000','#ff4444','#ff8800','#888888','#c0c0c0',
    '#800080','#4B0082','#006400','#8B008B',
  ],
  shoe: [
    '#6B3F26','#4a2800','#3b1f0a','#111111','#1a1a1a',
    '#8B7355','#A0522D','#8B4513','#654321','#D2691E',
    '#d4a843','#b8860b','#C0C0C0','#808080','#ffffff',
    '#000080','#2c3e50','#8B0000',
  ],
  button: [
    '#8B7355','#d4a843','#b8860b','#C0C0C0','#a0a0a0',
    '#0d0d0d','#333333','#1a1a2e','#f5f5f5','#ffffff',
    '#800020','#1e3a8a','#2d4a00','#4a0000','#8B4513',
  ]
}

export function SwatchGrid({ colors, selected, onSelect }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '6px 0' }}>
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => onSelect(color)}
          title={color}
          style={{
            width: '30px', height: '30px',
            borderRadius: '50%',
            background: color,
            border: selected === color ? '3px solid #1a1a2e' : '2px solid rgba(0,0,0,0.18)',
            cursor: 'pointer',
            transition: 'all 0.18s',
            transform: selected === color ? 'scale(1.18)' : 'scale(1)',
            boxShadow: selected === color ? '0 0 8px rgba(0,0,0,0.3)' : 'none',
          }}
        />
      ))}
    </div>
  )
}
