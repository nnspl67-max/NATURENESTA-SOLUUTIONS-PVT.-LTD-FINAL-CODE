export interface InquirySubmission {
  source: 'contact' | 'quote' | 'career';
  name: string;
  email: string;
  phone: string;
  company?: string;
  requirement?: string;
  serviceCategory?: string;
  industry?: string;
  projectLocation?: string;
  timeline?: string;
  role?: string;
  message?: string;
  website?: string;
}

export interface InquiryResult {
  ok: boolean;
  delivered?: 'web3forms' | 'resend' | 'smtp' | 'mailto_fallback';
  recipient?: string;
  mailtoUrl?: string;
  error?: string;
}

function buildClientMailtoUrl(recipient: string, payload: InquirySubmission): string {
  const sourceTitle =
    payload.source === 'quote'
      ? 'Project RFQ / Quote Request'
      : payload.source === 'career'
        ? 'Career Application'
        : 'Direct Project Inquiry';

  const subject = `[NATURENESTA SOLUUTIONS] ${sourceTitle} from ${payload.name.trim()}${
    payload.company?.trim() ? ` (${payload.company.trim()})` : ''
  }`;

  const lines = [
    `Inquiry Type: ${sourceTitle}`,
    `Full Name: ${payload.name.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Company: ${payload.company?.trim() || 'Not specified'}`,
    `Service / Role: ${(payload.serviceCategory || payload.requirement || payload.role || '').trim() || 'Not specified'}`,
  ];

  if (payload.industry?.trim()) lines.push(`Industry: ${payload.industry.trim()}`);
  if (payload.projectLocation?.trim()) lines.push(`Location: ${payload.projectLocation.trim()}`);
  if (payload.timeline?.trim()) lines.push(`Timeline: ${payload.timeline.trim()}`);

  lines.push('', 'Message / Technical Details:', payload.message?.trim() || 'No additional notes provided.');

  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

async function resolvePublicWeb3FormsConfig(): Promise<{ accessKey: string; recipient: string }> {
  const buildKey = ((import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_WEB3FORMS_ACCESS_KEY || '').trim();
  if (buildKey) {
    return { accessKey: buildKey, recipient: 'nnspl67@gmail.com' };
  }

  try {
    const cfgRes = await fetch('/api/inquiry-public-key');
    const contentType = cfgRes.headers.get('content-type') || '';
    if (cfgRes.ok && contentType.includes('application/json')) {
      const cfg = (await cfgRes.json().catch(() => ({}))) as {
        web3formsPublicKey?: string;
        recipient?: string;
      };
      return {
        accessKey: (cfg.web3formsPublicKey || '').trim(),
        recipient: (cfg.recipient || 'nnspl67@gmail.com').trim(),
      };
    }
  } catch {
    // Fall back to empty key when no backend config endpoint exists
  }
  return { accessKey: '', recipient: 'nnspl67@gmail.com' };
}

export async function submitInquiryEmail(payload: InquirySubmission): Promise<InquiryResult> {
  if (payload.website && payload.website.trim().length > 0) {
    return { ok: true, delivered: 'web3forms' };
  }

  const { accessKey, recipient } = await resolvePublicWeb3FormsConfig();
  const fallbackMailto = buildClientMailtoUrl(recipient, payload);

  if (accessKey) {
    const sourceTitle =
      payload.source === 'quote'
        ? 'Project RFQ / Quote Request'
        : payload.source === 'career'
          ? 'Career Application'
          : 'Direct Project Inquiry';

    const subject = `[NATURENESTA SOLUUTIONS] ${sourceTitle} from ${payload.name.trim()}${
      payload.company?.trim() ? ` (${payload.company.trim()})` : ''
    }`;

    const w3Payload: Record<string, string> = {
      access_key: accessKey,
      subject,
      from_name: 'NATURENESTA SOLUUTIONS Website',
      name: payload.name.trim(),
      email: payload.email.trim(),
      replyto: payload.email.trim(),
      phone: payload.phone.trim(),
      company: payload.company?.trim() || 'Not specified',
      inquiry_type: sourceTitle,
      service_or_role: (payload.serviceCategory || payload.requirement || payload.role || '').trim() || 'Not specified',
      message: payload.message?.trim() || 'No additional notes provided.',
    };

    if (payload.industry?.trim()) w3Payload.industry = payload.industry.trim();
    if (payload.projectLocation?.trim()) w3Payload.project_location = payload.projectLocation.trim();
    if (payload.timeline?.trim()) w3Payload.timeline = payload.timeline.trim();

    try {
      const w3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(w3Payload),
      });

      const w3Data = (await w3Res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (w3Res.ok && w3Data.success) {
        return {
          ok: true,
          delivered: 'web3forms',
          recipient,
        };
      }

      return {
        ok: false,
        error: w3Data.message || 'Web3Forms rejected the inquiry. Please verify your VITE_WEB3FORMS_ACCESS_KEY or try WhatsApp/email below.',
        recipient,
        mailtoUrl: fallbackMailto,
      };
    } catch {
      return {
        ok: false,
        error: 'Could not reach Web3Forms from your browser. Please use Email App or WhatsApp below.',
        recipient,
        mailtoUrl: fallbackMailto,
      };
    }
  }

  try {
    const response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get('content-type') || '';
    const data = contentType.includes('application/json')
      ? ((await response.json().catch(() => ({}))) as InquiryResult)
      : ({} as InquiryResult);

    if (!response.ok || !data.ok) {
      return {
        ok: false,
        error:
          data.error ||
          'Email key (VITE_WEB3FORMS_ACCESS_KEY) is not configured on this deployment. Please use Email App or WhatsApp below.',
        mailtoUrl: data.mailtoUrl || fallbackMailto,
        recipient: data.recipient || recipient,
      };
    }

    return data;
  } catch {
    return {
      ok: false,
      error: 'Unable to reach email service right now. Please use Email App or WhatsApp below.',
      mailtoUrl: fallbackMailto,
      recipient,
    };
  }
}
