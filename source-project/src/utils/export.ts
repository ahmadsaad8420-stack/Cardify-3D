import html2canvas from 'html2canvas';

export async function exportCard(node: HTMLElement, name: string): Promise<void> {
  const canvas = await html2canvas(node, {
    scale: Math.min(3, Math.max(1, window.devicePixelRatio || 1)),
    backgroundColor: null,
    useCORS: false,
    allowTaint: false,
    logging: false,
    imageTimeout: 10000,
  });

  const safeName = name.trim().replace(/[^\p{L}\p{M}\p{N}_-]+/gu, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'card';
  const link = document.createElement('a');
  link.download = `${safeName}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
