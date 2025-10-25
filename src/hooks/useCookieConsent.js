import { useCookies } from 'react-cookie';

const COOKIE_KEY = 'cookie_consent';

export const useCookieConsent = () => {
  const [cookies, setCookie, removeCookie] = useCookies([COOKIE_KEY]);

  const hasConsented = cookies[COOKIE_KEY] === 'true';

  const giveConsent = () => {
    setCookie(COOKIE_KEY, 'true', { path: '/', maxAge: 60 * 60 * 24 * 365 }); // 1 year
  };

  const revokeConsent = () => {
    removeCookie(COOKIE_KEY, { path: '/' });
  };

  return { hasConsented, giveConsent, revokeConsent };
};
