const json = async (path: string) => {
  const response = await fetch(path, { headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error('Ma’lumotni olishda xatolik: ' + response.status);
  return response.json();
};
export const api = {
  get: async (path: string) => {
    if (path === '/api/files') return { data: await json('/data/files.json') };
    throw new Error('Bu amal Cloudflare media xotirasi ulanmaguncha mavjud emas.');
  },
  post: async () => { throw new Error('Fayl yuklash Cloudflare media xotirasi sozlangach yoqiladi.'); },
  delete: async () => { throw new Error('Fayl boshqaruvi Cloudflare media xotirasi sozlangach yoqiladi.'); }
};
export const auth = {
  getUser: async () => null,
  signInWithRedirect: async () => { throw new Error('Administrator kirishi hali Cloudflare Access bilan ulanmagan.'); },
  signOut: async () => undefined
};
