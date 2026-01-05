import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { Resend } from 'resend';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from the dist folder in production
const distPath = path.join(__dirname, '..', 'dist');
app.use(express.static(distPath));

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY
    ? 'repl ' + process.env.REPL_IDENTITY
    : process.env.WEB_REPL_RENEWAL
    ? 'depl ' + process.env.WEB_REPL_RENEWAL
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return { apiKey: connectionSettings.settings.api_key, fromEmail: connectionSettings.settings.from_email };
}

async function getUncachableResendClient() {
  const { apiKey, fromEmail } = await getCredentials();
  return {
    client: new Resend(apiKey),
    fromEmail
  };
}

app.post('/api/audit-request', async (req, res) => {
  try {
    const { firstName, lastName, website, email, challenge } = req.body;

    if (!firstName || !lastName || !email) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const { client, fromEmail } = await getUncachableResendClient();

    const emailContent = `
New Lead - Turf Pro Digital

Name: ${firstName} ${lastName}
Email: ${email}
Website: ${website || 'Not provided'}
Biggest Challenge: ${challenge || 'Not specified'}

---
This lead came from the Turf Pro Digital website free audit form.
    `.trim();

    const { data, error } = await client.emails.send({
      from: fromEmail || 'onboarding@resend.dev',
      to: ['justin@aryocg.com', 'frank.sturm@greenacelawncare.com'],
      subject: 'New Lead, Turf Pro Digital',
      text: emailContent,
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(500).json({ error: 'Failed to send email' });
    }

    console.log('Email sent successfully:', data);
    res.json({ success: true, message: 'Audit request submitted successfully' });
  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Catch-all route to serve the frontend for client-side routing
// Inject absolute URLs for OG meta tags
app.get('/{*path}', (req, res) => {
  const indexPath = path.join(distPath, 'index.html');
  
  // Read and modify index.html to inject absolute URLs for OG tags
  fs.readFile(indexPath, 'utf8', (err: Error | null, html: string) => {
    if (err) {
      return res.sendFile(indexPath);
    }
    
    // Determine the base URL - always use HTTPS for OG tags
    const host = req.get('host') || req.get('x-forwarded-host') || 'turfprodigital.com';
    const baseUrl = `https://${host}`;
    
    // Replace relative OG image URLs with absolute URLs
    const modifiedHtml = html
      .replace(/content="\/og-lawn-care\.jpg"/g, `content="${baseUrl}/og-lawn-care.jpg"`)
      .replace(/content="\/blog-lawn-aeration-header\.png"/g, `content="${baseUrl}/blog-lawn-aeration-header.png"`);
    
    res.send(modifiedHtml);
  });
});

// Use 3001 in development (Vite handles frontend on 5000), 5000 in production
const isDev = process.env.NODE_ENV !== 'production';
const PORT = Number(process.env.PORT) || (isDev ? 3001 : 5000);
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
