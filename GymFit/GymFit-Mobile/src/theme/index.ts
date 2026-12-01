// Tema único do app. Antes existiam 4 paletas (caylanne, felipe, julio e a do Login).
export const colors = {
  background: '#151619',
  surface: '#202328',
  surfaceAlt: '#272B31',
  border: '#30353D',
  text: '#F2F2F3',
  muted: '#92969E',
  subtle: '#6F747C',
  orange: '#FF783B',
  orangeSoft: '#7A4B31', // balão enviado (laranja com baixa opacidade)
  teal: '#35D6B0',
  yellow: '#F3C934',
  error: '#FF5D5D',
  tabIcon: '#292E35',
  tabLabel: '#777D86',
  onOrange: '#171717',
  neutral: '#343941',
  danger: '#A83D3D',
  dangerText: '#E5604F',
  dangerBorder: '#5A2E2E',
  overlay: 'rgba(0,0,0,0.78)',
  page: '#202020', // fundo fora do "celular"
} as const;

export const layout = {
  phoneWidth: 390,
  phoneHeight: 844,
} as const;
