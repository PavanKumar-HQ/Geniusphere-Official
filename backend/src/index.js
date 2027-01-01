import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// In-memory store fallback when MONGODB_URI is not configured
const progressStore = new Map();

const progressSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, unique: true },
    email: String,
    name: String,
    xp: { type: Number, default: 0 },
    streak: { type: Number, default: 1 },
    freezes: { type: Number, default: 1 },
    completedIds: { type: [String], default: [] },
    badges: { type: [String], default: [] },
  },
  { timestamps: true }
);

const StudentProgress =
  mongoose.models.StudentProgress || mongoose.model('StudentProgress', progressSchema);

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'geniusphere-backend' });
});

// Verify Google ID token via Google's tokeninfo endpoint
app.post('/api/auth/google', async (req, res) => {
  const { idToken } = req.body || {};
  if (!idToken || typeof idToken !== 'string') {
    return res.status(400).json({ error: 'idToken is required' });
  }

  try {
    const verifyRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
    );
    if (!verifyRes.ok) {
      return res.status(401).json({ error: 'Invalid Google ID token' });
    }
    const payload = await verifyRes.json();

    if (
      process.env.GOOGLE_CLIENT_ID &&
      payload.aud !== process.env.GOOGLE_CLIENT_ID
    ) {
      return res.status(401).json({ error: 'Token audience mismatch' });
    }

    return res.json({
      user: {
        id: payload.sub,
        email: payload.email,
        name: payload.name || payload.email,
        picture: payload.picture,
        provider: 'google',
      },
    });
  } catch (err) {
    return res.status(502).json({ error: 'Failed to verify token with Google' });
  }
});

// Read student progress
app.get('/api/progress/:userId', async (req, res) => {
  const { userId } = req.params;
  try {
    if (mongoose.connection.readyState === 1) {
      const doc = await StudentProgress.findOne({ userId }).lean();
      return res.json(doc || { userId, xp: 0, streak: 1, freezes: 1, completedIds: [], badges: [] });
    }
    const record = progressStore.get(userId) || {
      userId,
      xp: 0,
      streak: 1,
      freezes: 1,
      completedIds: [],
      badges: [],
    };
    return res.json(record);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to load progress' });
  }
});

// Save/sync student progress
app.post('/api/progress/:userId', async (req, res) => {
  const { userId } = req.params;
  const { email, name, xp, streak, freezes, completedIds, badges } = req.body || {};

  const payload = {
    userId,
    email: typeof email === 'string' ? email : undefined,
    name: typeof name === 'string' ? name : undefined,
    xp: Number.isFinite(xp) ? Math.max(0, xp) : 0,
    streak: Number.isFinite(streak) ? Math.max(1, streak) : 1,
    freezes: Number.isFinite(freezes) ? Math.max(0, freezes) : 1,
    completedIds: Array.isArray(completedIds) ? completedIds.slice(0, 500) : [],
    badges: Array.isArray(badges) ? badges.slice(0, 100) : [],
  };

  try {
    if (mongoose.connection.readyState === 1) {
      const doc = await StudentProgress.findOneAndUpdate(
        { userId },
        { $set: payload },
        { upsert: true, new: true }
      ).lean();
      return res.json(doc);
    }
    progressStore.set(userId, payload);
    return res.json(payload);
  } catch (err) {
    return res.status(500).json({ error: 'Failed to save progress' });
  }
});

const startServer = async () => {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('Connected to MongoDB');
    } else {
      console.log('MONGODB_URI not found in environment, using in-memory progress store');
    }

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
