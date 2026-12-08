import { contact } from '../data/profile';

/** Télécharge le PDF s'il existe dans /public, sinon ouvre l'impression (fallback propre). */
export async function downloadCV() {
  const url = `${import.meta.env.BASE_URL}${contact.cvFile}`;
  try {
    const res = await fetch(url, { method: 'HEAD' });
    if (res.ok && (res.headers.get('content-type') ?? '').includes('pdf')) {
      const a = document.createElement('a');
      a.href = url;
      a.download = contact.cvFile;
      document.body.appendChild(a);
      a.click();
      a.remove();
      return;
    }
  } catch {
    /* hors-ligne ou fichier absent → impression */
  }
  window.print();
}
