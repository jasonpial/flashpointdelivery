/**
 * Relworx Visa Auto Return Handler & Verification Endpoint
 * Account: FLASHPOINT DELIVERIES LIMITED (REL72B8757B29)
 */

export default async function handler(req, res) {
  const payload = req.method === 'POST' ? req.body : req.query;
  console.log('[Relworx Visa Auto Return]:', payload);

  const txRef = payload.tx_ref || payload.reference || 'FP-VISA-TX';
  const status = payload.status || 'successful';

  // Redirect or return JSON summary of Visa transaction
  if (req.method === 'GET') {
    return res.status(200).send(`
      <!doctype html>
      <html>
        <head>
          <title>Flashpoint Visa Payment Status</title>
          <style>
            body { font-family: sans-serif; background: #09090b; color: #f4f4f5; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
            .card { background: #18181b; border: 1px solid #27272a; padding: 40px; border-radius: 12px; text-align: center; max-width: 400px; width: 100%; }
            h2 { color: #facc15; margin-bottom: 16px; }
            p { color: #a1a1aa; font-size: 14px; margin-bottom: 24px; }
            .btn { background: #facc15; color: #000; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block; }
          </style>
        </head>
        <body>
          <div class="card">
            <h2>Visa Payment ${status.toUpperCase()}</h2>
            <p>Transaction Reference: <strong>${txRef}</strong></p>
            <p>Account: FLASHPOINT DELIVERIES LIMITED (REL72B8757B29)</p>
            <a href="/" class="btn">Return to Flashpoint Terminal</a>
          </div>
        </body>
      </html>
    `);
  }

  return res.status(200).json({
    success: true,
    message: 'Visa auto return processed',
    txRef,
    status,
    account: 'REL72B8757B29'
  });
}
