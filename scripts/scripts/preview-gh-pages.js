import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 4173;

// Serve static files from the dist directory at the base path
app.use('/openconsole-astro-site', express.static(path.join(__dirname, '../dist')));

// Serve the root with a directory listing (like GitHub Pages)
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>GitHub Pages Simulation</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; margin: 40px; }
        .container { max-width: 600px; }
        .link { color: #0366d6; text-decoration: none; }
        .link:hover { text-decoration: underline; }
        .success { color: #28a745; }
        .info { background: #f6f8fa; padding: 16px; border-radius: 6px; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🚀 GitHub Pages Preview Server</h1>
        <p>This simulates the exact GitHub Pages environment for your OpenConsole project.</p>
        
        <div class="info">
          <h3>📂 Available Paths:</h3>
          <ul>
            <li><a href="/openconsole-astro-site/" class="link">📱 OpenConsole App</a> - Your Astro application</li>
            <li><a href="/openconsole-astro-site/test/" class="link">🧪 Test Page</a> - Component verification</li>
          </ul>
        </div>
        
        <div class="info">
          <h3>✅ Test Checklist:</h3>
          <ol>
            <li>Click on "OpenConsole App" above</li>
            <li>Verify the landing page loads correctly</li>
            <li>Check that all icons and styles are working</li>
            <li>Test navigation and interactive components</li>
            <li>Verify the test page works properly</li>
          </ol>
        </div>
        
        <p class="success">✨ If everything works here, it will work on GitHub Pages!</p>
      </div>
    </body>
    </html>
  `);
});

// Handle Astro routing - serve static files
app.get('/openconsole-astro-site/*', (req, res) => {
  const requestedPath = req.path.replace('/openconsole-astro-site', '');
  const filePath = path.join(__dirname, '../dist', requestedPath);
  
  // Check if it's a directory request, serve index.html
  if (requestedPath.endsWith('/') || requestedPath === '') {
    const indexPath = path.join(filePath, 'index.html');
    if (fs.existsSync(indexPath)) {
      res.sendFile(indexPath);
      return;
    }
  }
  
  // Check if file exists
  if (fs.existsSync(filePath)) {
    res.sendFile(filePath);
  } else {
    // Try index.html for potential routes
    const indexPath = path.join(__dirname, '../dist/index.html');
    if (fs.existsSync(indexPath)) {
      res.sendFile(indexPath);
    } else {
      res.status(404).send('Build not found. Run "npm run build" first.');
    }
  }
});

app.listen(PORT, () => {
  console.log(`
🌐 GitHub Pages Preview Server Running!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📱 OpenConsole App: http://localhost:${PORT}/openconsole-astro-site/
🏠 Server Root:     http://localhost:${PORT}/

This exactly simulates your GitHub Pages environment.
Press Ctrl+C to stop the server.
`);
});
