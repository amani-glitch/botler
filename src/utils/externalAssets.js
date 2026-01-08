const loadedScripts = new Map();
const loadedStylesheets = new Map();

const supportsPreload = () => {
  if (typeof document === 'undefined') {
    return false;
  }
  const link = document.createElement('link');
  return !!link.relList && link.relList.supports && link.relList.supports('preload');
};

/**
 * Load an external script exactly once and return a promise that resolves when ready.
 * Subsequent calls reuse the same promise to avoid duplicating network requests.
 */
export const loadScriptOnce = (src, { async = true, defer = false } = {}) => {
  if (typeof document === 'undefined') {
    return Promise.resolve(null);
  }

  if (loadedScripts.has(src)) {
    return loadedScripts.get(src);
  }

  const existingScript = document.querySelector(`script[src="${src}"]`);
  if (existingScript && existingScript.dataset.ready === 'true') {
    const promise = Promise.resolve(existingScript);
    loadedScripts.set(src, promise);
    return promise;
  }

  const promise = new Promise((resolve, reject) => {
    const script = existingScript || document.createElement('script');
    script.src = src;
    script.async = async;
    script.defer = defer;
    script.crossOrigin = script.crossOrigin || 'anonymous';

    const handleLoad = () => {
      script.dataset.ready = 'true';
      resolve(script);
    };

    const handleError = (event) => {
      if (!existingScript && script.parentNode) {
        script.parentNode.removeChild(script);
      }
      loadedScripts.delete(src);
      reject(new Error(`Failed to load script: ${src}`));
      if (event && event.preventDefault) {
        event.preventDefault();
      }
    };

    script.addEventListener('load', handleLoad, { once: true });
    script.addEventListener('error', handleError, { once: true });

    if (!existingScript) {
      document.head.appendChild(script);
    }
  });

  loadedScripts.set(src, promise);
  return promise;
};

/**
 * Load an external stylesheet without blocking rendering.
 * Returns a promise that resolves once the stylesheet is ready.
 */
export const loadStylesheetOnce = (href) => {
  if (typeof document === 'undefined') {
    return Promise.resolve(null);
  }

  const existingEntry = loadedStylesheets.get(href);
  if (existingEntry) {
    const trackedElement = existingEntry.element;
    if (trackedElement && trackedElement.isConnected) {
      return existingEntry.promise;
    }

    const liveElement = document.querySelector(`link[href="${href}"]`);
    if (liveElement) {
      const promise = existingEntry.promise || Promise.resolve(liveElement);
      loadedStylesheets.set(href, { element: liveElement, promise });
      return promise;
    }

    loadedStylesheets.delete(href);
  }

  const existingLink = document.querySelector(`link[href="${href}"]`);
  if (existingLink && (existingLink.rel === 'stylesheet' || existingLink.dataset.ready === 'true')) {
    const resolved = Promise.resolve(existingLink);
    loadedStylesheets.set(href, { element: existingLink, promise: resolved });
    return resolved;
  }

  const promise = new Promise((resolve, reject) => {
    const link = document.createElement('link');
    link.href = href;
    link.rel = supportsPreload() ? 'preload' : 'stylesheet';
    link.as = link.rel === 'preload' ? 'style' : undefined;
    link.crossOrigin = link.crossOrigin || 'anonymous';
    link.dataset.dynamicStylesheet = 'true';

    const finalize = () => {
      link.rel = 'stylesheet';
      link.media = 'all';
      link.dataset.ready = 'true';
      link.removeAttribute('as');
      resolve(link);
    };

    link.addEventListener('load', finalize, { once: true });
    link.addEventListener('error', (event) => {
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
      loadedStylesheets.delete(href);
      reject(new Error(`Failed to load stylesheet: ${href}`));
      if (event && event.preventDefault) {
        event.preventDefault();
      }
    }, { once: true });

    if (link.rel === 'stylesheet') {
      link.media = 'print';
    }

    document.head.appendChild(link);

    if (link.rel === 'stylesheet') {
      // Some browsers do not trigger load for already cached stylesheets.
      if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(() => {
          link.media = 'all';
        });
      } else {
        link.media = 'all';
      }
    }
  });

  loadedStylesheets.set(href, { element: null, promise });

  promise
    .then((element) => {
      loadedStylesheets.set(href, { element, promise });
      return element;
    })
    .catch(() => {
      // failure already handled in rejection; no-op to avoid unhandled
    });

  return promise;
};
