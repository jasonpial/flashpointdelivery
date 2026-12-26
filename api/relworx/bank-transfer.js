/**
 * Relworx Bank Transfer Webhook & API Handler
 * Account: FLASHPOINT DELIVERIES LIMITED (REL72B8757B29)
 */

export default async function handler(req, res) {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const payload = req.method === 'POST' ? req.body : req.query;
    console.log('[Relworx Bank Transfer Webhook Received]:', payload);

    const reference = payload.reference || `FP-BANK-${Date.now()}`;
    const status = payload.status || 'successful';
    const amount = payload.amount || 0;
    const bankName = payload.bank_name || 'Standard Chartered / Stanbic Bank Uganda';

    return res.status(200).json({
      success: true,
      message: 'Bank transfer webhook processed successfully',
      account: 'REL72B8757B29',
      business: 'FLASHPOINT DELIVERIES LIMITED',
      bankTransfer: {
        reference,
        status,
        amount,
        bankName,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Bank transfer webhook error:', error);
    return res.status(500).json({ error: 'Bank transfer webhook processing failed', details: error.message });
  }
}
