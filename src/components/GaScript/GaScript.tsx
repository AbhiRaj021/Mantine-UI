import { useEffect } from 'react';

declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

export function GaScript() {
  useEffect(() => {
    // Initialize dataLayer
    window.dataLayer = window.dataLayer || [];
    
    const gtag = (...args: any[]) => {
      window.dataLayer.push(args);
    };

    // Make gtag globally available
    window.gtag = gtag;

    // Add gtag script
    const script1 = document.createElement('script');
    script1.async = true;
    script1.src = 'https://www.googletagmanager.com/gtag/js?id=G-NGWJJB04JB';
    document.head.appendChild(script1);

    // Initialize gtag
    script1.onload = () => {
      gtag('js', new Date());
      gtag('config', 'G-NGWJJB04JB');
    };

    return () => {
      document.head.removeChild(script1);
    };
  }, []);

  return null;
}
