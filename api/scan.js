export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { url, body, method, headers: reqHeaders } = req.body;
  if (!url) return res.status(400).json({ error: 'No URL provided' });

  const allowed = ['api.etherscan.io','api.basescan.org','blockchain.info','api.mainnet-beta.solana.com'];
  if (!allowed.some(d => url.includes(d))) return res.status(403).json({ error: 'Domain not allowed' });

  try {
    const fetchOptions = { method: method || 'GET', headers: { 'Content-Type': 'application/json' } };
    if (body) fetchOptions.body = typeof body === 'string' ? body : JSON.stringify(body);
    
    const response = await fetch(url, fetchOptions);
    const text = await response.text();
    
    try {
      const data = JSON.parse(text);
      return res.status(200).json(data);
    } catch {
      return res.status(200).send(text);
    }
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
