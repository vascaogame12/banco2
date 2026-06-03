import { StyleSheet } from 'react-native';

const cor = {background: '#000000',
  surface: '#1A1A1A',
  surfaceElevated: '#242424',
  border: '#2E2E2E',
  white: '#FFFFFF',
  textSecondary: '#A0A0A0',
  textMuted: '#606060',
  gold: '#C9A84C',
  goldLight: '#E2C27D',
  background_btn: '#000000',};

export const COLORS = cor;
export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cor.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },

  
  headerContainer: {
    marginBottom: 36,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: cor.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '700',
    color: cor.gold,
    letterSpacing: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: cor.white,
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  titleAccent: {
    color: cor.gold,
  },
  subtitle: {
    fontSize: 14,
    color: cor.textSecondary,
    letterSpacing: 0.3,
  },
  dividerGold: {
    width: 40,
    height: 2,
    backgroundColor: cor.gold,
    marginBottom: 28,
    borderRadius: 2,
  },

  
  fieldGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: cor.textSecondary,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  required: {
    color: cor.gold,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cor.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: cor.border,
    paddingHorizontal: 16,
    height: 52,
  },
  inputWrapperFocused: {
    borderColor: cor.gold,
    backgroundColor: cor.surfaceElevated,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: cor.white,
    fontSize: 15,
    fontWeight: '400',
    letterSpacing: 0.3,
  },
  eyeButton: {
    padding: 4,
    marginLeft: 8,
  },

  
  selectWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cor.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: cor.border,
    paddingHorizontal: 16,
    height: 52,
    justifyContent: 'space-between',
  },
  selectLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectFlag: {
    fontSize: 20,
    marginRight: 10,
    marginLeft: 10,
  },
  selectText: {
    color: cor.white,
    fontSize: 15,
  },

  selectOptions: {
    backgroundColor: cor.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: cor.border,
    marginTop: 8,
    overflow: 'hidden',
  },
  selectOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: cor.border,
  },
  selectOptionText: {
    color: cor.white,
    marginLeft: 8,
    fontSize: 15,
  },

  
  passwordHint: {
    fontSize: 11,
    color: cor.textMuted,
    marginTop: 6,
    letterSpacing: 0.3,
  },
  phoneHint: {
    fontSize: 11,
    color: cor.textMuted,
    marginTop: 6,
    letterSpacing: 0.3,
  },

  
  /* indicadores de força da senha removidos */

  
  termsContainer: {
    marginTop: 8,
    marginBottom: 28,
    paddingHorizontal: 4,
  },
  termsText: {
    fontSize: 12,
    color: cor.textMuted,
    lineHeight: 18,
    textAlign: 'center',
  },
  termsLink: {
    color: cor.gold,
    fontWeight: '600',
  },

  
  button: {
    backgroundColor: cor.gold,
    borderRadius: 14,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    shadowColor: cor.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
    marginBottom: 24,
  },
  buttonText: {
    color: cor.background,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  buttonIcon: {
    marginLeft: 10,
  },

  
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 13,
    color: cor.textSecondary,
  },
  loginLink: {
    fontSize: 13,
    color: cor.gold,
    fontWeight: '700',
    marginLeft: 4,
    letterSpacing: 0.3,
  },
});