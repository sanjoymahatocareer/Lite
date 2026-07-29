import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  initialJobs,
  initialLatestUpdates,
  initialCategories,
  initialMockTestCategories,
  initialPreviousYearPapers,
  initialAdConfigs,
  initialSettings
} from './src/data/initialData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_FILE = path.join(process.cwd(), 'data', 'db.json');

// Ensure data directory exists
if (!fs.existsSync(path.dirname(DATA_FILE))) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
}

// Load or initialize DB state
let db = {
  jobs: [...initialJobs],
  latestUpdates: [...initialLatestUpdates],
  categories: [...initialCategories],
  mockTestCategories: [...initialMockTestCategories],
  previousYearPapers: [...initialPreviousYearPapers],
  adConfigs: [...initialAdConfigs],
  settings: { ...initialSettings }
};

if (fs.existsSync(DATA_FILE)) {
  try {
    const rawData = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(rawData);
    db = { ...db, ...parsed };
  } catch (err) {
    console.error('Error reading db.json, using initial data:', err);
  }
} else {
  saveDb();
}

function saveDb() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to write db.json:', err);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Get full app state
  app.get('/api/state', (_req, res) => {
    res.json(db);
  });

  // Admin Auth Check
  app.post('/api/admin/login', (req, res) => {
    const { password } = req.body;
    if (password === 'admin123' || password === 'admin') {
      res.json({ success: true, token: 'wbmocktest-admin-secret-token' });
    } else {
      res.status(401).json({ success: false, message: 'ভুল পিন / পাসওয়ার্ড (Incorrect Pin / Password)' });
    }
  });

  // Manage Jobs
  app.get('/api/jobs', (_req, res) => {
    res.json(db.jobs);
  });

  app.post('/api/jobs', (req, res) => {
    const newJob = {
      ...req.body,
      id: req.body.id || `job-${Date.now()}`,
      createdAt: req.body.createdAt || new Date().toISOString().split('T')[0]
    };
    db.jobs.unshift(newJob);
    saveDb();
    res.status(201).json(newJob);
  });

  app.put('/api/jobs/:id', (req, res) => {
    const { id } = req.params;
    const index = db.jobs.findIndex(j => j.id === id);
    if (index !== -1) {
      db.jobs[index] = { ...db.jobs[index], ...req.body };
      saveDb();
      res.json(db.jobs[index]);
    } else {
      res.status(404).json({ error: 'Job not found' });
    }
  });

  app.delete('/api/jobs/:id', (req, res) => {
    const { id } = req.params;
    db.jobs = db.jobs.filter(j => j.id !== id);
    saveDb();
    res.json({ success: true });
  });

  // Manage Latest Updates
  app.get('/api/latest-updates', (_req, res) => {
    res.json(db.latestUpdates);
  });

  app.post('/api/latest-updates', (req, res) => {
    const newUpdate = {
      ...req.body,
      id: req.body.id || `lu-${Date.now()}`
    };
    db.latestUpdates.unshift(newUpdate);
    saveDb();
    res.status(201).json(newUpdate);
  });

  app.put('/api/latest-updates/:id', (req, res) => {
    const { id } = req.params;
    const idx = db.latestUpdates.findIndex(u => u.id === id);
    if (idx !== -1) {
      db.latestUpdates[idx] = { ...db.latestUpdates[idx], ...req.body };
      saveDb();
      res.json(db.latestUpdates[idx]);
    } else {
      res.status(404).json({ error: 'Update not found' });
    }
  });

  app.delete('/api/latest-updates/:id', (req, res) => {
    const { id } = req.params;
    db.latestUpdates = db.latestUpdates.filter(u => u.id !== id);
    saveDb();
    res.json({ success: true });
  });

  // Manage Mock Test Categories & PDFs
  app.get('/api/mock-tests', (_req, res) => {
    res.json(db.mockTestCategories);
  });

  app.post('/api/mock-tests', (req, res) => {
    const newCat = {
      ...req.body,
      id: req.body.id || `mt-${Date.now()}`,
      pdfs: req.body.pdfs || []
    };
    db.mockTestCategories.push(newCat);
    saveDb();
    res.status(201).json(newCat);
  });

  app.put('/api/mock-tests/:id', (req, res) => {
    const { id } = req.params;
    const idx = db.mockTestCategories.findIndex(m => m.id === id);
    if (idx !== -1) {
      db.mockTestCategories[idx] = { ...db.mockTestCategories[idx], ...req.body };
      saveDb();
      res.json(db.mockTestCategories[idx]);
    } else {
      res.status(404).json({ error: 'Mock test category not found' });
    }
  });

  app.delete('/api/mock-tests/:id', (req, res) => {
    const { id } = req.params;
    db.mockTestCategories = db.mockTestCategories.filter(m => m.id !== id);
    saveDb();
    res.json({ success: true });
  });

  // Manage Previous Year Papers
  app.get('/api/previous-papers', (_req, res) => {
    res.json(db.previousYearPapers);
  });

  app.post('/api/previous-papers', (req, res) => {
    const newPaper = {
      ...req.body,
      id: req.body.id || `pyp-${Date.now()}`
    };
    db.previousYearPapers.push(newPaper);
    saveDb();
    res.status(201).json(newPaper);
  });

  app.put('/api/previous-papers/:id', (req, res) => {
    const { id } = req.params;
    const idx = db.previousYearPapers.findIndex(p => p.id === id);
    if (idx !== -1) {
      db.previousYearPapers[idx] = { ...db.previousYearPapers[idx], ...req.body };
      saveDb();
      res.json(db.previousYearPapers[idx]);
    } else {
      res.status(404).json({ error: 'Previous paper not found' });
    }
  });

  app.delete('/api/previous-papers/:id', (req, res) => {
    const { id } = req.params;
    db.previousYearPapers = db.previousYearPapers.filter(p => p.id !== id);
    saveDb();
    res.json({ success: true });
  });

  // Settings & Ad Configurations
  app.get('/api/settings', (_req, res) => {
    res.json(db.settings);
  });

  app.post('/api/settings', (req, res) => {
    db.settings = { ...db.settings, ...req.body };
    saveDb();
    res.json(db.settings);
  });

  app.get('/api/ads', (_req, res) => {
    res.json(db.adConfigs);
  });

  app.post('/api/ads', (req, res) => {
    db.adConfigs = req.body;
    saveDb();
    res.json(db.adConfigs);
  });

  // Sitemap XML Generator Endpoint
  app.get('/sitemap.xml', (_req, res) => {
    const baseUrl = process.env.APP_URL || 'https://wbmocktest.in';
    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
    xml += `  <url><loc>${baseUrl}/</loc><changefreq>daily</changefreq><priority>1.0</priority></url>\n`;

    db.jobs.forEach(job => {
      xml += `  <url><loc>${baseUrl}/#job-${job.id}</loc><lastmod>${job.createdAt}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>\n`;
    });

    db.mockTestCategories.forEach(mt => {
      xml += `  <url><loc>${baseUrl}/#mock-${mt.id}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>\n`;
    });

    xml += `</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  });

  // Robots.txt Endpoint
  app.get('/robots.txt', (_req, res) => {
    const baseUrl = process.env.APP_URL || 'https://wbmocktest.in';
    const robots = `User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${baseUrl}/sitemap.xml\n`;
    res.header('Content-Type', 'text/plain');
    res.send(robots);
  });

  // Vite Middleware in dev or Static in prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
