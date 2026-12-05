// publicadas.ts - Páginas de conteúdo que já estão (ou entram agora) no ar.
// Uma página só entra nesta lista quando estiver pronta para publicar.
// O sitemap e os links entre páginas leem esta lista: link para página fora dela vira texto simples.
// 05/12/2026: as 6 páginas entram juntas no 1.º lote (decisão do Marcos).

export const PUBLICADAS: string[] = [
  '/implantes-dentarios/',
  '/dr-jamil-mizrahi/',
  '/protocolo-dentario/',
  '/carga-imediata/',
  '/cirurgia-guiada/',
  '/planejamento-digital-3d/',
];

export const publicada = (href: string): boolean => PUBLICADAS.includes(href.split('#')[0]);
