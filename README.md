# Energizers and Group Building selection

App per telefono con energizer e giochi di group building pronti all'uso, in italiano e inglese.

Indirizzo: https://roky-333.github.io/energizer/

Si installa sulla schermata home (iPhone: Condividi, poi Aggiungi alla schermata Home; Android: Installa app) e funziona anche offline.

## File

- `data.js`: tutti i giochi. È l'unico file da cambiare per aggiungere o correggere un gioco.
- `index.html`: l'app. Contiene grafica, disegni e carattere dei titoli.
- `sw.js`: la copia offline. A ogni modifica, di qualsiasi file, aumenta il numero in `VERSION`.
- `manifest.webmanifest`: nome e icona per l'installazione.

## Aggiungere un gioco

1. In `data.js` copia un gioco simile, incollalo in fondo alla lista e cambia i testi. `id` deve essere unico, senza spazi: è anche il link diretto (`#id`).
2. Scegli il disegno con `field`, l'ultima voce del gioco. Se manca, l'app usa un disegno semplice ricavato da `fmt`.
3. In `sw.js` aumenta `VERSION`.
4. In `index.html` aggiorna il numero di giochi nel meta `claude:search`. Il numero nel sottotitolo si calcola da solo.

### Come si scrive `field`

Esempio: `"field": {"shape": "file", "teams": 2, "pass": "balloon"}` disegna due squadre in fila che si passano un palloncino.

`shape` dice come si mette il gruppo:

| `shape` | Disegno |
|---|---|
| `file` | squadre in fila, uno dietro l'altro |
| `row` | squadre affiancate, mano nella mano |
| `face` | squadre divise in due metà, una di fronte all'altra |
| `ring` | in cerchio |
| `pair` | a coppie |
| `free` | sparsi |
| `one` | tutti in una fila sola |
| `blob` | due squadre in gruppo davanti a te |
| `front` | tutti in riga davanti a te |
| `crowd` | tutti intorno a te, a semicerchio |
| `snake` | serpenti |
| `chain` | catene che partono da una linea |
| `sheet` | squadre intorno a un telo |
| `tag` | uno insegue gli altri |
| `hug` | gruppetti da 5 |
| `bridge`, `octo`, `duo`, `stage`, `lie`, `chairs`, `tris`, `isle`, `vowel`, `walk` | fatti apposta per un solo gioco |

Come si divide il gruppo:

- `teams`: quante squadre.
- `equal: true`: squadre per forza uguali. Chi avanza dà una mano.
- `size: [6, 8]`: da 6 a 8 persone per squadra, al posto di `teams`.
- `exact: 4`: squadre da 4 precise.
- `split_from: 20`: da 20 persone in su si fanno due cerchi o due gruppi.

Dettagli facoltativi:

- `pass`: l'oggetto che passa di mano (`balloon`, `ball`, `cup`, `hoop`, `drop`, `flour`, `bottle`).
- `goal`: cosa c'è davanti alla fila (`spot`, `balloon`, `balloons`, `tower`, `log`, `bowl`, `sheetpaper`). Con `run: true` il primo corre fin lì.
- `you: true`: mostra dove stai tu. Con `"ball"` hai la palla.
- `center`, `hands`, `chairs`, `jump`, `blind` (tutti `true`): uno al centro, mano nella mano, seduti, saltano, bendati.

### Materiali contati da soli

L'app legge il testo italiano dei materiali (`mat_it`) e calcola il numero quando trova "uno a testa" o "una a testa", "per squadra", "per coppia", "uno in meno dei giocatori".
