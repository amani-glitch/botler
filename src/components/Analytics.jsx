import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const GA_MEASUREMENT_ID = 'G-MQ5XVFQYFH';

function sendPageView(path) {
  if (typeof window === 'undefined') return;
  if (!('gtag' in window)) return;
  window.gtag('config', GA_MEASUREMENT_ID, {
    page_path: path,
  });
}

export default function Analytics() {
  const location = useLocation();

  useEffect(() => {
    sendPageView(location.pathname + location.search);
  }, [location.pathname, location.search]);

  return null;
}


