export async function POST(request: Request): Promise<Response> {
  let body: { idToken?: unknown } = {};
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const { idToken } = body;
  if (!idToken || typeof idToken !== 'string') {
    return Response.json({ error: 'idToken is required' }, { status: 400 });
  }

  try {
    const verifyRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
    );
    if (!verifyRes.ok) {
      return Response.json({ error: 'Invalid Google ID token' }, { status: 401 });
    }

    const payload = (await verifyRes.json()) as {
      aud?: string;
      sub?: string;
      email?: string;
      name?: string;
      picture?: string;
    };

    if (process.env.GOOGLE_CLIENT_ID && payload.aud !== process.env.GOOGLE_CLIENT_ID) {
      return Response.json({ error: 'Token audience mismatch' }, { status: 401 });
    }

    return Response.json({
      user: {
        id: payload.sub || '',
        email: payload.email || '',
        name: payload.name || payload.email || 'Student',
        picture: payload.picture,
        provider: 'google',
      },
    });
  } catch {
    return Response.json({ error: 'Failed to verify token with Google' }, { status: 502 });
  }
}
