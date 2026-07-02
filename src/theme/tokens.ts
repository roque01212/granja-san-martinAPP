export const colors = {
  yolk: '#FFC107', yolkDeep: '#785900', yolkSoft: '#FFF1C4', eggshell: '#FDFCF8',
  canvas: '#F7F5EE', paper: '#FFFFFF', carton: '#E8E2D5', graphite: '#1A1C1C',
  inkSecondary: '#5E5F5C', inkTertiary: '#777774', inkMuted: '#A3A39F',
  success: '#2F6B45', successSoft: '#E2F2E7', warning: '#A25B00', warningSoft: '#FFF0D8',
  danger: '#BA1A1A', dangerSoft: '#FFDAD6', info: '#355D7A', infoSoft: '#E3F1FA',
  border: 'rgba(79,70,50,0.16)', borderSoft: 'rgba(79,70,50,0.08)', control: '#F0EEE7',
  white: '#FFFFFF', transparent: 'transparent',
} as const;
export const spacing = { xxs: 4, xs: 8, sm: 12, md: 16, lg: 24, xl: 32, xxl: 40 } as const;
export const radius = { sm: 8, md: 12, lg: 18, xl: 24, pill: 999 } as const;
export const shadow = { shadowColor: '#3F2E00', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.07, shadowRadius: 14, elevation: 2 } as const;
export const typography = {
  heading: 'PlusJakartaSans_700Bold', headingMedium: 'PlusJakartaSans_600SemiBold',
  body: 'WorkSans_400Regular', bodyMedium: 'WorkSans_500Medium', bodyBold: 'WorkSans_600SemiBold',
} as const;
