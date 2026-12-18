'use client';

import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const handleChoice = (answer: string) => {
    localStorage.setItem('cookie-consent', answer);
    setVisible(false);
    if (answer === 'granted') {
      setAccepted(true);
    }
  };

  useEffect(() => {
    if (!accepted) return;

    const script = document.createElement('script');
    script.innerHTML = `
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "zm6nkdn4d3");
    window.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  `;
    document.head.appendChild(script);
  }, [accepted]);

  useEffect(() => {
    const consentSaved = localStorage.getItem('cookie-consent');

    if (consentSaved === 'granted') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAccepted(true);
    } else if (!consentSaved) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex flex-col items-center justify-center gap-2 bg-gray-800 p-4 text-white md:flex-row">
      <p>
        We are using cookies to improve your experience. Do you consent to us
        using Microsoft Clarity to collect analytics cookies, such as heat
        mapping and session recordings?
      </p>
      <div className="flex flex-row gap-2">
        <button
          className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
          onClick={() => handleChoice('granted')}
        >
          Accept
        </button>
        <button
          className="rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
          onClick={() => handleChoice('denied')}
        >
          Reject
        </button>
      </div>
    </div>
  );
}
