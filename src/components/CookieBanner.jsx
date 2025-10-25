import React from 'react';
import { useCookieConsent } from '../hooks/useCookieConsent';

const CookieBanner = () => {
  const { hasConsented, giveConsent } = useCookieConsent();

  if (hasConsented) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-black text-white px-4 py-3 flex justify-between items-center z-50">
      <p className="text-sm">🍪 This site uses cookies to enhance user experience. By continuing, you accept our use of cookies.</p>
      <button
        onClick={giveConsent}
        className="bg-purple-600 text-white px-3 py-1 rounded ml-4"
      >
        Accept
      </button>
    </div>
  );
};

export default CookieBanner;
