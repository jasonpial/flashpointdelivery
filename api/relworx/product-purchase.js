/**
 * Relworx Product Purchase Webhook & API Handler
 * Account: FLASHPOINT DELIVERIES LIMITED (REL72B8757B29)
 */

export default async function handler(req, res) {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const payload = req.method === 'POST' ? req.body : req.query;
    console.log('[Relworx Product Purchase Webhook Received]:', payload);

    const reference = payload.reference || `FP-PROD-${Date.now()}`;
    const status = payload.status || 'successful';
    const amount = payload.amount || 0;
    const productId = payload.product_id || payload.productId || 'GENERAL-CARGO';

    return res.status(200).json({
      success: true,
      message: 'Product purchase webhook processed successfully',
      account: 'REL72B8757B29',
      business: 'FLASHPOINT DELIVERIES LIMITED',
      purchase: {
        reference,
        status,
        amount,
        productId,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Product purchase webhook error:', error);
    return res.status(500).json({ error: 'Product purchase webhook processing failed', details: error.message });
  }
}
