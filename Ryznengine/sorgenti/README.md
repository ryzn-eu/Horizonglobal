# Ryzn Engine · Sorgenti 1.0.0

Il nucleo grafico pubblico si trova in [engine/src](engine/src). Deriva da Three.js r188, include i renderer, le geometrie e i materiali e aggiunge il punto di integrazione `scene.ryzn?.tick(milliseconds)` prima dell’aggiornamento delle matrici. La licenza MIT si applica al nucleo pubblicato in chiaro. Gli addon in engine/addons richiedono un alias di bundling da `three` a `engine/src/Three.js`.

Usa Node 22 o successivo ed esegui `npm test` in questa cartella. Per un progetto web puoi importare direttamente i moduli ES.

```js
import { Scene, Mesh, BoxGeometry, MeshStandardMaterial } from './engine/src/Three.js'
const scena = new Scene()
const forma = new Mesh(new BoxGeometry(), new MeshStandardMaterial())
scena.add(forma)
scena.ryzn = { tick(ms) { forma.rotation.y = ms * 0.0004 } }
```

L’editor completo, il linguaggio RyznScrypt, le integrazioni native e gli asset originali restano proprietari. Il materiale di ricostruzione riservato è in un archivio OpenPGP cifrato. La chiave è custodita separatamente. La distribuzione pubblica del nucleo funziona in autonomia, senza interprete.

[Scarica l’editor](https://sb-horizon.eu/Ryznengine/#download) · [Guida per sviluppatori](https://sb-horizon.eu/Ryznengine/#sviluppatori)
