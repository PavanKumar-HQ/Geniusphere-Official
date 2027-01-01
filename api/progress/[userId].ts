interface ProgressRecord {
  userId: string;
  email?: string;
  name?: string;
  xp: number;
  streak: number;
  freezes: number;
  completedIds: string[];
  badges: string[];
}

const progressStore = new Map<string, ProgressRecord>();

function extractUserId(request: Request): string {
  const url = new URL(request.url);
  const parts = url.pathname.split('/').filter(Boolean);
  return decodeURIComponent(parts[parts.length - 1] || 'guest');
}

export async function GET(request: Request): Promise<Response> {
  const userId = extractUserId(request);
  const record = progressStore.get(userId) || {
    userId,
    xp: 0,
    streak: 1,
    freezes: 1,
    completedIds: [],
    badges: [],
  };
  return Response.json(record);
}

export async function POST(request: Request): Promise<Response> {
  const userId = extractUserId(request);
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const record: ProgressRecord = {
    userId,
    email: typeof body.email === 'string' ? body.email : undefined,
    name: typeof body.name === 'string' ? body.name : undefined,
    xp: typeof body.xp === 'number' && Number.isFinite(body.xp) ? Math.max(0, body.xp) : 0,
    streak: typeof body.streak === 'number' && Number.isFinite(body.streak) ? Math.max(1, body.streak) : 1,
    freezes: typeof body.freezes === 'number' && Number.isFinite(body.freezes) ? Math.max(0, body.freezes) : 1,
    completedIds: Array.isArray(body.completedIds) ? body.completedIds.slice(0, 500).map(String) : [],
    badges: Array.isArray(body.badges) ? body.badges.slice(0, 100).map(String) : [],
  };

  progressStore.set(userId, record);
  return Response.json(record);
}
