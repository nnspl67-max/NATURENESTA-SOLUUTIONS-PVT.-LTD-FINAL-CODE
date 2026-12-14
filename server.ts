import 'dotenv/config';
import compression from 'compression';
import express from 'express';
import type { Request, Response } from 'express';
import nodemailer from 'nodemailer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DEFAULT_RECIPIENT_EMAIL = 'nnspl67@gmail.com';
const MAX_SUBMISSIONS_PER_WINDOW = 15;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const ipRateLimits = new Map<string, RateLimitEntry>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (ipRateLimits.size > 1000) {
    for (const [key, entry] of ipRateLimits.entries()) {
      if (entry.resetAt <= now) {
        ipRateLimits.delete(key);
      }
    }
  }

  const existing = ipRateLimits.get(ip);
  if (!existing || existing.resetAt <= now) {
    ipRateLimits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (existing.count >= MAX_SUBMISSIONS_PER_WINDOW) {
    return true;
  }

  existing.count += 1;
  return false;
}

function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email: string): boolean {
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
}

interface InquiryPayload {
  source: 'contact' | 'quote' | 'career';
  name: string;
  email: string;
  phone: string;
  company: string;
  subjectLabel: string;
  industry: string;
  projectLocation: string;
  timeline: string;
  message: string;
}

function parseInquiryPayload(body: unknown): { data?: InquiryPayload; error?: string; isBot?: boolean } {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request body.' };
  }

  const raw = body as Record<string, unknown>;

  // Honeypot trap for automated spam bots
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return { isBot: true };
  }

  const rawSource = cleanText(raw.source, 20);
  const source: InquiryPayload['source'] =
    rawSource === 'quote' || rawSource === 'career' ? rawSource : 'contact';

  const name = stripHeaderBreaks(cleanText(raw.name, 120));
  const email = stripHeaderBreaks(cleanText(raw.email, 160));
  const phone = stripHeaderBreaks(cleanText(raw.phone, 40));
  const company = stripHeaderBreaks(cleanText(raw.company, 160));
  const subjectLabel = stripHeaderBreaks(
    cleanText(raw.serviceCategory ?? raw.requirement ?? raw.role, 180)
  );
  const industry = stripHeaderBreaks(cleanText(raw.industry, 120));
  const projectLocation = stripHeaderBreaks(cleanText(raw.projectLocation, 160));
  const timeline = stripHeaderBreaks(cleanText(raw.timeline, 120));
  const message = cleanText(raw.message, 4000);

  if (name.length < 2) {
    return { error: 'Please provide your name.' };
  }
  if (!isValidEmail(email)) {
    return { error: 'Please provide a valid email address.' };
  }
  if (phone.length < 6) {
    return { error: 'Please provide a valid phone number.' };
  }

  return {
    data: {
      source,
      name,
      email,
      phone,
      company,
      subjectLabel,
      industry,
      projectLocation,
      timeline,
      message,
    },
  };
}

function buildEmailContent(data: InquiryPayload) {
  const sourceTitle =
    data.source === 'quote'
      ? 'Project RFQ / Quote Request'
      : data.source === 'career'
        ? 'Career Application'
        : 'Direct Project Inquiry';

  const subject = `[NATURENESTA SOLUUTIONS] ${sourceTitle} from ${data.name}${
    data.company ? ` (${data.company})` : ''
  }`;

  const rows: Array<[string, string]> = [
    ['Inquiry Type', sourceTitle],
    ['Full Name', data.name],
    ['Email', data.email],
    ['Phone', data.phone],
    ['Company', data.company || 'Not specified'],
    [data.source === 'career' ? 'Applied Role' : 'Service / Scope', data.subjectLabel || 'Not specified'],
  ];

  if (data.industry) rows.push(['Industry Sector', data.industry]);
  if (data.projectLocation) rows.push(['Project Location', data.projectLocation]);
  if (data.timeline) rows.push(['Target Timeline', data.timeline]);

  const plainLines = [
    `New ${sourceTitle} - NATURENESTA SOLUUTIONS PRIVATE LIMITED`,
    '------------------------------------------------------------',
    ...rows.map(([label, val]) => `${label}: ${val}`),
    '',
    'Message / Technical Details:',
    data.message || 'No additional notes provided.',
  ];

  const htmlRows = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 14px;font-weight:700;color:#2C3848;border-bottom:1px solid #E2E8F0;width:180px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;color:#3D4852;border-bottom:1px solid #E2E8F0;vertical-align:top;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;background:#F1F5F9;padding:24px;color:#2C3848;">
      <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #CBD5E1;">
        <div style="background:#2C3848;padding:20px 24px;color:#FFFFFF;">
          <div style="font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:#FF6B75;font-weight:700;">
            NATURENESTA SOLUUTIONS PRIVATE LIMITED
          </div>
          <h2 style="margin:6px 0 0;font-size:20px;font-weight:700;color:#FFFFFF;">
            New ${escapeHtml(sourceTitle)}
          </h2>
        </div>
        <div style="padding:20px 24px;">
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            ${htmlRows}
          </table>
          <div style="margin-top:20px;padding:16px;background:#F8FAFC;border-radius:10px;border:1px solid #E2E8F0;">
            <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#FF434F;margin-bottom:8px;">
              Message &amp; Technical Details
            </div>
            <div style="font-size:14px;line-height:1.6;color:#334155;white-space:pre-wrap;">${escapeHtml(
              data.message || 'No additional notes provided.'
            )}</div>
          </div>
        </div>
      </div>
    </div>
  `;

  return {
    subject,
    text: plainLines.join('\n'),
    html,
  };
}

function buildMailtoUrl(recipient: string, subject: string, textBody: string): string {
  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(textBody)}`;
}

async function startServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(compression({ threshold: 1024 }));

  app.use((req: Request, res: Response, next) => {
    const forwardedProto = req.headers['x-forwarded-proto'];
    const proto = Array.isArray(forwardedProto) ? forwardedProto[0] : forwardedProto;
    const hostHeader = typeof req.headers.host === 'string' ? req.headers.host : '';
    const isLocalHost =
      !hostHeader ||
      hostHeader.startsWith('localhost') ||
      hostHeader.startsWith('127.0.0.1') ||
      hostHeader.startsWith('0.0.0.0') ||
      hostHeader.startsWith('[::1]');

    if (isProd && proto === 'http' && !isLocalHost && /^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(hostHeader)) {
      res.redirect(301, `https://${hostHeader}${req.originalUrl}`);
      return;
    }

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

    if (isProd) {
      if (req.secure || proto === 'https') {
        res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
      }
      res.setHeader(
        'Content-Security-Policy',
        [
          "default-src 'self'",
          "base-uri 'self'",
          "object-src 'none'",
          "script-src 'self' 'wasm-unsafe-eval'",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com data:",
          "img-src 'self' data: blob: https:",
          "connect-src 'self' data: blob: https://api.web3forms.com",
          "frame-src 'self' https://maps.google.com https://www.google.com",
          "worker-src 'self' blob:",
          "form-action 'self' https://api.web3forms.com",
          'upgrade-insecure-requests',
        ].join('; ')
      );
    }

    next();
  });

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ ok: true, status: 'healthy' });
  });

  app.get('/api/inquiry-public-key', (_req: Request, res: Response) => {
    const web3formsPublicKey = process.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() || '';
    const recipient = stripHeaderBreaks(process.env.INQUIRY_TO_EMAIL || DEFAULT_RECIPIENT_EMAIL);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ web3formsPublicKey, recipient });
  });

  app.post('/api/inquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many submissions. Please wait a few minutes and try again.',
      });
      return;
    }

    const parsed = parseInquiryPayload(req.body);
    if (parsed.isBot) {
      res.status(200).json({ ok: true, delivered: 'smtp' });
      return;
    }

    if (parsed.error || !parsed.data) {
      res.status(400).json({ ok: false, error: parsed.error || 'Invalid form fields.' });
      return;
    }

    const recipient = stripHeaderBreaks(process.env.INQUIRY_TO_EMAIL || DEFAULT_RECIPIENT_EMAIL);
    const { subject, text, html } = buildEmailContent(parsed.data);

    const legacyWeb3formsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const resendFromEmail = stripHeaderBreaks(
      process.env.RESEND_FROM_EMAIL?.trim() || 'NATURENESTA SOLUUTIONS Website <onboarding@resend.dev>'
    );
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT) || 465;
    const smtpSecure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : smtpPort === 465;

    if (resendApiKey) {
      try {
        const resendRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: resendFromEmail,
            to: [recipient],
            reply_to: parsed.data.email,
            subject,
            html,
            text,
          }),
          signal: AbortSignal.timeout(10000),
        });

        const resendData = (await resendRes.json().catch(() => ({}))) as { id?: string; message?: string };
        if (resendRes.ok && resendData.id) {
          res.status(200).json({
            ok: true,
            delivered: 'resend',
            recipient,
          });
          return;
        }

        console.error('Resend rejected inquiry submission with status:', resendRes.status);
        if (!smtpUser || !smtpPass) {
          res.status(422).json({
            ok: false,
            error: 'Email service returned an error. Please check your Resend sender/recipient settings or use WhatsApp/email app below.',
            recipient,
            mailtoUrl: buildMailtoUrl(recipient, subject, text),
          });
          return;
        }
      } catch (err) {
        console.error('Resend request error:', err instanceof Error ? err.message : 'Unknown error');
        if (!smtpUser || !smtpPass) {
          res.status(422).json({
            ok: false,
            error: 'Could not reach email service. Please use WhatsApp or your email app below.',
            recipient,
            mailtoUrl: buildMailtoUrl(recipient, subject, text),
          });
          return;
        }
      }
    }

    if (!smtpUser || !smtpPass) {
      if (legacyWeb3formsKey) {
        res.status(422).json({
          ok: false,
          error:
            'Please rename WEB3FORMS_ACCESS_KEY to VITE_WEB3FORMS_ACCESS_KEY in your environment variables (Web3Forms requires browser submission), or use Email App / WhatsApp below.',
          recipient,
          mailtoUrl: buildMailtoUrl(recipient, subject, text),
        });
        return;
      }

      res.status(200).json({
        ok: true,
        delivered: 'mailto_fallback',
        recipient,
        mailtoUrl: buildMailtoUrl(recipient, subject, text),
      });
      return;
    }

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"NATURENESTA SOLUUTIONS Website" <${smtpUser}>`,
        to: recipient,
        replyTo: `${parsed.data.name} <${parsed.data.email}>`,
        subject,
        text,
        html,
      });

      res.status(200).json({
        ok: true,
        delivered: 'smtp',
        recipient,
      });
    } catch (err) {
      console.error('Failed to send inquiry email via SMTP:', err instanceof Error ? err.message : 'Unknown error');
      res.status(422).json({
        ok: false,
        error: 'Could not send email via mail server. Please use WhatsApp or your email app below.',
        recipient,
        mailtoUrl: buildMailtoUrl(recipient, subject, text),
      });
    }
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'API route not found.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.join(distDir, 'index.html');
    if (!fs.existsSync(indexHtmlPath)) {
      console.warn('Warning: dist/index.html not found. Run "npm run build" before starting the production server.');
    }

    app.use(
      express.static(distDir, {
        dotfiles: 'ignore',
        maxAge: '1y',
        immutable: true,
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache, must-revalidate');
          } else if (filePath.includes(`${path.sep}assets${path.sep}aistudio${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        },
      })
    );
    app.get('/assets/*', (_req: Request, res: Response) => {
      res.status(404).end();
    });
    app.get('*', (_req: Request, res: Response) => {
      res.setHeader('Cache-Control', 'no-cache, must-revalidate');
      res.sendFile(indexHtmlPath);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
