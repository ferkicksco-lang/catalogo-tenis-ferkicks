// Función de servidor para consultar el catálogo público de Innventory.
// Al ejecutarse en el servidor, evita que el navegador tenga que llamar directamente a Innventory (CORS).
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
  try {
    const upstream = await fetch('https://api.innventory.co/api/v1/public/catalog/dr-sneakss?v=A65E7D', {
      headers: { 'Accept': 'application/json' }
    });
    if (!upstream.ok) {
      res.status(upstream.status).json({ error: 'No se pudo consultar el inventario de origen.' });
      return;
    }
    const data = await upstream.json();
    res.status(200).json({ items: Array.isArray(data.items) ? data.items : [] });
  } catch (error) {
    res.status(502).json({ error: 'Error al conectar con el inventario de origen.' });
  }
}
