import { AppError } from '../http.js';

export function createAuthBudget({ now = Date.now, perIp = 60, perEmail = 15, maxKeys = 4096, maxConcurrent = 4 } = {}) {
  const counts = new Map();
  let window;
  let concurrent = 0;

  return async function withAuthBudget(ip, email, work) {
    const currentWindow = Math.floor(now() / 60_000);
    if (window !== currentWindow) {
      counts.clear();
      window = currentWindow;
    }
    const keys = [`ip:${ip}`, `email:${email}`];
    const newKeys = keys.filter(key => !counts.has(key)).length;
    if (concurrent >= maxConcurrent || counts.size + newKeys > maxKeys
        || (counts.get(keys[0]) ?? 0) >= perIp || (counts.get(keys[1]) ?? 0) >= perEmail) {
      throw new AppError(429, 'Muitas tentativas. Aguarde um momento e tente novamente.');
    }
    for (const key of keys) counts.set(key, (counts.get(key) ?? 0) + 1);
    concurrent += 1;
    try {
      return await work();
    } finally {
      concurrent -= 1;
    }
  };
}
