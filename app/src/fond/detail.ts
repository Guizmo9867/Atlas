import { addProtocol } from 'maplibre-gl'
import Ouvrier from './detail.worker?worker'

/** Adresse « detail://z/x/y » : tuiles du satellite simulé fabriquées dans le navigateur (voir detail.worker.ts) */
let ouvriers: Worker[] = [], suivant = 0
const attente = new Map<number, { ok: (b: ImageBitmap) => void; non: (e: Error) => void }>()
const base = new URL(import.meta.env.BASE_URL + 'fond/satellite/', location.href).href
addProtocol('detail', (demande, arret) => new Promise((ok, non) => {
  if (!ouvriers.length) ouvriers = Array.from({ length: Math.min(3, Math.max(1, (navigator.hardwareConcurrency || 2) - 1)) }, () => {
    const o = new Ouvrier(); o.onmessage = (e: MessageEvent<{ id: number; b?: ImageBitmap; erreur?: string }>) => { const a = attente.get(e.data.id); attente.delete(e.data.id); if (e.data.b) a?.ok(e.data.b); else a?.non(new Error(e.data.erreur)) }; return o })
  const [z, x, y] = demande.url.replace('detail://', '').split('/').map(Number), id = ++suivant
  attente.set(id, { ok: (b) => ok({ data: b }), non })
  arret.signal.addEventListener('abort', () => { attente.delete(id); non(new DOMException('annulé', 'AbortError')) })
  ouvriers[id % ouvriers.length].postMessage({ id, base, z, x, y })
}))
