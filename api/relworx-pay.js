/**
 * Relworx Payments API Handler (MTN Mobile Money, Airtel Money, and ATM / Credit Cards)
 * Integrates with Relworx Payments API v2 (https://payments.relworx.com/api)
 */

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { amount, phone, provider, reference, customerName, description } = req.body;

  try {
    const relworxApiKey = process.env.RELWORX_API_KEY || process.env.VITE_RELWORX_API_KEY;
    const relworxBaseUrl = process.env.RELWORX_BASE_URL || 'https://payments.relworx.com/api';

    if (!amount || !reference) {
      return res.status(400).json({ error: 'Missing required transaction parameters (amount, reference)' });
    }

    // If Relworx API key is configured on server, make actual live API request to Relworx v2
    if (relworxApiKey && !relworxApiKey.includes('placeholder')) {
      const endpoint = `${relworxBaseUrl}/payment/request`;
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Accept': 'application/vnd.relworx.v2',
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${relworxApiKey}`
        },
        body: JSON.stringify({
          reference: reference,
          msisdn: phone || '+256700000000',
          amount: Number(amount),
          currency: 'UGX',
          provider: provider || 'mtn', // mtn, airtel, or card
          description: description || 'Flashpoint Secure Carriage & Escort',
          customer_name: customerName || 'Valued Client'
        })
      });

      const data = await response.json();
      
      if (!response.ok) {
        return res.status(response.status).json({
          success: false,
          error: data.message || 'Relworx payment request failed',
          details: data
        });
      }

      return res.status(200).json({
        success: true,
        provider: 'Relworx',
        gatewayResponse: data
      });
    }

    // Simulated / Test Mode Response for Development & Testing
    console.log(`[Relworx Test Mode] Processing ${provider?.toUpperCase()} / Card payment for ${amount} UGX, ref: ${reference}`);

    return res.status(200).json({
      success: true,
      simulated: true,
      provider: 'Relworx',
      gatewayResponse: {
        status: 'successful',
        transaction_id: `RLX-UG-${Math.floor(100000 + Math.random() * 900000)}`,
        reference: reference,
        amount: amount,
        currency: 'UGX',
        channel: provider || 'mtn_momo',
        message: 'Relworx payment processed successfully (simulated test mode)'
      }
    });

  } catch (error) {
    console.error('Relworx API Handler Error:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Internal server error during Relworx payment processing'
    });
  }
}
