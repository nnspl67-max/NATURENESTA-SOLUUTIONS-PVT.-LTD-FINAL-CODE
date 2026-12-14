const preloadedUrls = new Set<string>();

interface NetworkInfo {
  saveData?: boolean;
  effectiveType?: string;
}

export function shouldBackgroundPreload(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & {
    connection?: NetworkInfo;
    deviceMemory?: number;
  };
  if (nav.connection?.saveData) return false;
  const effectiveType = nav.connection?.effectiveType;
  if (effectiveType === 'slow-2g' || effectiveType === '2g') return false;
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2) return false;
  if (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) return false;
  return true;
}

/**
 * Fetches and decodes an image in the background so opening modals or switching slides is instant.
 */
export function preloadImage(url?: string): void {
  if (!url || typeof window === 'undefined' || preloadedUrls.has(url)) {
    return;
  }

  preloadedUrls.add(url);
  const img = new Image();
  img.decoding = 'async';
  img.src = url;

  if (typeof img.decode === 'function') {
    img.decode().catch(() => {
      // Ignore decode errors for off-screen/unmounted preloads
    });
  }
}

/**
 * Preloads a list of image URLs progressively during browser idle time on capable devices.
 */
export function preloadImagesInIdle(urls: string[]): () => void {
  if (typeof window === 'undefined' || !shouldBackgroundPreload()) {
    return () => {};
  }

  const queue = Array.from(new Set(urls.filter((u) => Boolean(u) && !preloadedUrls.has(u))));
  if (queue.length === 0) {
    return () => {};
  }

  let cancelled = false;
  let timerId: number | undefined;

  const scheduleNext = () => {
    if (cancelled || queue.length === 0) return;

    const runBatch = () => {
      if (cancelled) return;
      const batch = queue.splice(0, 2);
      batch.forEach((url) => preloadImage(url));
      if (queue.length > 0) {
        timerId = window.setTimeout(scheduleNext, 160);
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };

    if (typeof win.requestIdleCallback === 'function') {
      win.requestIdleCallback(runBatch, { timeout: 1000 });
    } else {
      timerId = window.setTimeout(runBatch, 200);
    }
  };

  timerId = window.setTimeout(scheduleNext, 450);

  return () => {
    cancelled = true;
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
    }
  };
}
