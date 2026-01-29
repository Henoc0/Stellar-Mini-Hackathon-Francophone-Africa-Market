import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { hash, documentName, userId } = await req.json();

    if (!hash || !userId) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields: hash and userId' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const secretKey = Deno.env.get('STELLAR_TESTNET_SECRET_KEY');
    if (!secretKey) {
      console.error('STELLAR_TESTNET_SECRET_KEY not configured');
      return new Response(
        JSON.stringify({ error: 'Stellar secret key not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Starting Stellar certification for document:', documentName);
    console.log('Hash:', hash.substring(0, 20) + '...');

    // Use Stellar SDK via esm.sh for Deno compatibility
    const StellarSdk = await import("https://esm.sh/@stellar/stellar-sdk@12.3.0?bundle");
    const { Keypair, Horizon, TransactionBuilder, Networks, Operation, Memo, Asset } = StellarSdk.default || StellarSdk;

    // Create keypair from secret
    const sourceKeypair = Keypair.fromSecret(secretKey);
    const sourcePublicKey = sourceKeypair.publicKey();

    console.log('Source account:', sourcePublicKey);

    // Connect to Stellar Testnet
    const server = new Horizon.Server('https://horizon-testnet.stellar.org');

    // Load source account
    let sourceAccount;
    try {
      sourceAccount = await server.loadAccount(sourcePublicKey);
      console.log('Source account loaded, sequence:', sourceAccount.sequenceNumber());
    } catch (error: any) {
      console.error('Failed to load account:', error);
      // Try to fund the account if it doesn't exist
      if (error.response?.status === 404) {
        console.log('Account not found, attempting to fund via Friendbot...');
        try {
          const friendbotResponse = await fetch(
            `https://friendbot.stellar.org?addr=${encodeURIComponent(sourcePublicKey)}`
          );
          if (!friendbotResponse.ok) {
            throw new Error('Friendbot funding failed');
          }
          console.log('Account funded successfully!');
          sourceAccount = await server.loadAccount(sourcePublicKey);
        } catch (fundError) {
          console.error('Failed to fund account:', fundError);
          return new Response(
            JSON.stringify({ 
              error: 'Account not funded. Please fund your testnet account at https://laboratory.stellar.org',
              publicKey: sourcePublicKey
            }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
          );
        }
      } else {
        throw error;
      }
    }

    // Create a memo with the document hash (truncated to 28 bytes for memo text limit)
    const memoText = hash.replace('sha256:', '').substring(0, 28);

    // Build transaction with a small self-payment + memo containing the hash
    const transaction = new TransactionBuilder(sourceAccount, {
      fee: '100000', // 0.01 XLM in stroops
      networkPassphrase: Networks.TESTNET,
    })
      .addOperation(
        Operation.payment({
          destination: sourcePublicKey, // Self-payment
          asset: Asset.native(),
          amount: '0.0000001', // Minimum amount
        })
      )
      .addMemo(Memo.text(memoText))
      .setTimeout(30)
      .build();

    // Sign the transaction
    transaction.sign(sourceKeypair);

    console.log('Transaction built and signed');

    // Submit to network
    const result = await server.submitTransaction(transaction);

    console.log('Transaction successful!');
    console.log('Transaction hash:', result.hash);
    console.log('Ledger:', result.ledger);

    return new Response(
      JSON.stringify({
        success: true,
        transactionId: result.hash,
        ledger: result.ledger,
        explorerUrl: `https://stellar.expert/explorer/testnet/tx/${result.hash}`,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error: any) {
    console.error('Error in stellar-certify:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message || 'Failed to create Stellar transaction',
        details: error.response?.data || null
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});