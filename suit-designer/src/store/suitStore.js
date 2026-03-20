import { create } from 'zustand'

export const useSuitStore = create((set) => ({
  // Suit configuration
  jacket: true,
  shirt: true,
  waistcoat: true,
  tie: true,
  tieClip: true,
  pocketSquare: true,
  belt: true,
  pant: true,
  shoe: true,

  // Colors
  jacketColor: '#1a1a2e',
  pantColor: '#1a1a2e',
  shirtColor: '#ffffff',
  waistcoatColor: '#1a1a2e',
  tieColor: '#1e3a8a',
  liningColor: '#7f1d1d',
  buttonColor: '#8B7355',
  shoeColor: '#6B3F26',

  // Style options
  lapelStyle: 'notch',
  pocketStyle: 'flap',
  buttonCount: 2,
  fitStyle: 'slim',

  // Fabric pattern
  fabricPattern: 'solid',

  // Size
  suitSize: 'M',
  shoeSize: 9,

  // Monogram
  monogram: '',

  // Total price
  price: 855,

  // Actions
  togglePart: (part) => set((s) => ({ [part]: !s[part] })),
  setColor: (key, color) => set({ [key]: color }),
  setLapelStyle: (style) => set({ lapelStyle: style }),
  setPocketStyle: (style) => set({ pocketStyle: style }),
  setFabricPattern: (pattern) => set({ fabricPattern: pattern }),
  setSuitSize: (size) => set({ suitSize: size }),
  setShoeSize: (size) => set({ shoeSize: size }),
  setMonogram: (text) => set({ monogram: text }),
  setButtonCount: (count) => set({ buttonCount: count }),
  setFitStyle: (style) => set({ fitStyle: style }),
}))
