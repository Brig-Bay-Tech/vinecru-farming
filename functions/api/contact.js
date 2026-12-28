export async function onRequestPost(context) {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': 'application/json'
  };

  try {
    const body = await context.request.json();
    const { name, email, subject, message } = body;

    if (!name || !email) {
      return new Response(JSON.stringify({ error: 'Name and email required' }), { status: 400, headers: corsHeaders });
    }

    // Log submission (visible in Cloudflare dashboard → Workers → Logs)
    console.log('VINECRU_CONTACT:', JSON.stringify({
      name, email, subject, message,
      timestamp: new Date().toISOString()
    }));

    // Return success — form data is logged, we'll set up email forwarding separately
    return new Response(JSON.stringify({ success: true }), { status: 200, headers: corsHeaders });

  } catch (err) {
    return new Response(JSON.stringify({ error: 'Server error' }), { status: 500, headers: corsHeaders });
  }
}
