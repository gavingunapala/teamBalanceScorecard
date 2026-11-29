export function loadExpertValidationSummary(endpoint) {
  const trimmed = String(endpoint || '').trim();
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec\/?$/.test(trimmed)) {
    return Promise.reject(new Error('Enter the deployed Google Apps Script web app URL ending in /exec.'));
  }

  return new Promise((resolve, reject) => {
    const callbackName = `__teamTechValidation_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement('script');
    const timeout = window.setTimeout(() => finish(new Error('The Apps Script did not respond in time.')), 20000);

    function cleanup() {
      window.clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
    }

    function finish(error, result) {
      cleanup();
      if (error) reject(error);
      else resolve(result);
    }

    window[callbackName] = (result) => finish(null, result);
    script.onerror = () => finish(new Error('Could not load the Apps Script. Check its deployment URL and access settings.'));
    const url = new URL(trimmed.replace(/\/$/, ''));
    url.searchParams.set('callback', callbackName);
    script.src = url.toString();
    script.referrerPolicy = 'no-referrer';
    document.head.appendChild(script);
  });
}
