const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = 3000;
const DB_PATH = path.join(__dirname, '..', 'db.json');
const SESSION_COOKIE = 'acnh_session';

/** Lit db.json et renvoie l'objet parsé (users + items). */
async function readDb() {
  const raw = await fs.readFile(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

/** Enregistre l'objet complet dans db.json (indentation lisible). */
async function writeDb(db) {
  await fs.writeFile(DB_PATH, `${JSON.stringify(db, null, 2)}\n`, 'utf-8');
}

function generateUserId() {
  return crypto.randomBytes(6).toString('hex');
}

/** Renvoie l'utilisateur sans le mot de passe (réponse API / cookie session). */
function toPublicUser(user) {
  return {
    id: String(user.id),
    username: user.username,
    email: user.email,
  };
}

function setSessionCookie(res, userId) {
  res.cookie(SESSION_COOKIE, String(userId), {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
}

function clearSessionCookie(res) {
  res.clearCookie(SESSION_COOKIE, { httpOnly: true, sameSite: 'lax' });
}

async function findUserBySession(req) {
  const userId = req.cookies[SESSION_COOKIE];
  if (!userId) return null;

  const db = await readDb();
  const users = db.users ?? [];
  return users.find((user) => String(user.id) === String(userId)) ?? null;
}

app.use(
  cors({
    origin: 'http://localhost:4200',
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());

/** POST /api/auth/register — crée un compte et ouvre une session */
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        message: 'username, email et password sont requis.',
      });
    }

    const db = await readDb();
    const users = db.users ?? [];
    const normalizedEmail = email.trim().toLowerCase();
    const emailTaken = users.some(
      (user) => user.email?.trim().toLowerCase() === normalizedEmail,
    );

    if (emailTaken) {
      return res.status(409).json({ message: 'Cet email est déjà utilisé.' });
    }

    const newUser = {
      id: generateUserId(),
      username: username.trim(),
      email: email.trim(),
      password,
    };

    users.push(newUser);
    db.users = users;
    await writeDb(db);

    setSessionCookie(res, newUser.id);
    res.status(201).json(toPublicUser(newUser));
  } catch {
    res.status(500).json({ message: 'Impossible de créer le compte.' });
  }
});

/** POST /api/auth/login — vérifie email/password et ouvre une session */
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email?.trim() || !password) {
      return res.status(400).json({
        message: 'email et password sont requis.',
      });
    }

    const db = await readDb();
    const users = db.users ?? [];
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find(
      (entry) =>
        entry.email?.trim().toLowerCase() === normalizedEmail &&
        entry.password === password,
    );

    if (!user) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }

    setSessionCookie(res, user.id);
    res.json(toPublicUser(user));
  } catch {
    res.status(500).json({ message: 'Impossible de se connecter.' });
  }
});

/** GET /api/auth/me — utilisateur connecté (cookie de session) */
app.get('/api/auth/me', async (req, res) => {
  try {
    const user = await findUserBySession(req);

    if (!user) {
      return res.status(401).json({ message: 'Non connecté.' });
    }

    res.json(toPublicUser(user));
  } catch {
    res.status(500).json({ message: 'Impossible de charger la session.' });
  }
});

/** POST /api/auth/logout — supprime le cookie de session */
app.post('/api/auth/logout', (_req, res) => {
  clearSessionCookie(res);
  res.status(204).send();
});

/** GET /api/items — liste tous les meubles/objets ACNH */
app.get('/api/items', async (_req, res) => {
  try {
    const db = await readDb();
    res.json(db.items ?? []);
  } catch {
    res.status(500).json({ message: 'Impossible de lire la base de données.' });
  }
});

/** PATCH /api/items/:id — met à jour owned (corps JSON : { "owned": true|false }) */
app.patch('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { owned } = req.body;

    if (typeof owned !== 'boolean') {
      return res.status(400).json({
        message: 'Le corps doit contenir "owned" (true ou false).',
      });
    }

    const db = await readDb();
    const items = db.items ?? [];
    const index = items.findIndex((item) => String(item.id) === String(id));

    if (index === -1) {
      return res.status(404).json({ message: `Item "${id}" introuvable.` });
    }

    items[index].owned = owned;
    await writeDb(db);
    res.json(items[index]);
  } catch {
    res.status(500).json({ message: 'Impossible de mettre à jour l\'item.' });
  }
});

app.listen(PORT, () => {
  console.log(`API ACNH : http://localhost:${PORT}`);
  console.log(`  → GET   http://localhost:${PORT}/api/items`);
  console.log(`  → PATCH http://localhost:${PORT}/api/items/:id`);
  console.log(`  → POST  http://localhost:${PORT}/api/auth/register`);
  console.log(`  → POST  http://localhost:${PORT}/api/auth/login`);
  console.log(`  → GET   http://localhost:${PORT}/api/auth/me`);
  console.log(`  → POST  http://localhost:${PORT}/api/auth/logout`);
});
