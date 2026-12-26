/**
 * Relworx Send Payment (Payouts) Webhook & API Handler
 * Account: FLASHPOINT DELIVERIES LIMITED (REL72B8757B29)
 */

export default async function handler(req, res) {
  if (req.method !== 'POST' && req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const payload = req.method === 'POST' ? req.body : req.query;
    console.log('[Relworx Send Payment Webhook Received]:', payload);

    const reference = payload.reference || `FP-SEND-${Date.now()}`;
    const status = payload.status || 'successful';
    const amount = payload.amount || 0;
    const recipient = payload.msisdn || payload.phone || '+256700000000';

    return res.status(200).json({
      success: true,
      message: 'Send payment (payout) webhook processed successfully',
      account: 'REL72B8757B29',
      business: 'FLASHPOINT DELIVERIES LIMITED',
      payout: {
        reference,
        status,
        amount,
        recipient,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('Send payment webhook error:', error);
    return res.status(500).json({ error: 'Send payment webhook processing failed', details: error.message });
  }
}
