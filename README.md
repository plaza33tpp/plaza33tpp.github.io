# Carta · Restaurante Plaza 33

Carta digital del **Restaurante Plaza 33** (cocina peruana y amazónica), pensada para verse en el celular al escanear un código QR en la mesa.

🔗 **En línea:** https://plaza33tpp.github.io/

## ¿Cómo actualizar precios o platos?

La carta ya no se edita aquí. Se genera desde el proyecto `plaza33-web`:

1. Edita `data/menu.json` en `plaza33-web`.
2. Corre `python3 build.py --pages ../carta-plaza33`.
3. Sube el cambio de esta carpeta con `git push plaza33 main` (o pídele a Claude que lo haga).

El sitio se actualiza solo en 1–2 minutos. **El código QR no cambia nunca** — apunta a esta misma dirección, así que no hay que reimprimir nada.

## Estructura

- `index.html` — la carta completa, generada por `plaza33-web`.
- `assets/` — estilos, script de idiomas, ilustraciones botánicas y favicon.
- `qr/` — material imprimible del QR (no se publica en el sitio).
