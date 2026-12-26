import nodemailer from 'nodemailer';
import { logger } from '@/lib/logger';

/**
 * Sends a copy of every website enquiry by email, as a backup to the CRM.
 *
 * Server settings (in .env.server on the VPS):
 *   SMTP_HOST, SMTP_PORT (default 587), SMTP_USER, SMTP_PASS  – e.g. Amazon SES SMTP credentials
 *   MAIL_FROM            – a verified sender, e.g. "ZICA ZIMA Website <no-reply@zicazimapcmc.com>"
 *   ENQUIRY_MAIL_TO      – optional, comma-separated; overrides the default recipients below
 *
 * If SMTP is not configured, nothing is sent and the form still works.
 */
const DEFAULT_RECIPIENTS = ['admissions@zicazimapcmc.com'];

export type EnquiryMail = {
  kind: 'Enquiry' | 'Demo lecture registration';
  name: string;
  phone: string;
  email?: string | null;
  course?: string | null;
  location?: string | null;
  message?: string | null;
  slot?: string | null;
  stage?: string | null;
  source?: string | null;
  pageUrl?: string | null;
};

let transporter: nodemailer.Transporter | null = null;

function getTransporter(): nodemailer.Transporter | null {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    });
  }
  return transporter;
}

function recipients(): string[] {
  const fromEnv = (process.env.ENQUIRY_MAIL_TO || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return fromEnv.length ? fromEnv : DEFAULT_RECIPIENTS;
}

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function sendEnquiryMail(e: EnquiryMail): Promise<boolean> {
  const t = getTransporter();
  if (!t) return false;
  const from = process.env.MAIL_FROM || process.env.SMTP_USER!;
  const rows: [string, string | null | undefined][] = [
    ['Name', e.name],
    ['Phone', e.phone],
    ['Email', e.email],
    ['Course', e.course],
    ['Area', e.location],
    ['Session', e.slot],
    ['Stage', e.stage],
    ['Message', e.message],
    ['Source', e.source],
    ['Page', e.pageUrl],
  ];
  const filled = rows.filter(([, v]) => v && String(v).trim());
  const text = filled.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html =
    `<h2 style="font-family:Arial,sans-serif">New website ${esc(e.kind.toLowerCase())}</h2>` +
    `<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">` +
    filled
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 12px 6px 0;color:#555"><b>${esc(k)}</b></td><td style="padding:6px 0">${esc(String(v))}</td></tr>`
      )
      .join('') +
    `</table>`;
  try {
    await t.sendMail({
      from,
      to: recipients(),
      replyTo: e.email || undefined,
      subject: `New ${e.kind}: ${e.name} – ${e.course || 'ZICA ZIMA PCMC'}`,
      text,
      html,
    });
    logger.box('MAIL', `Enquiry mail sent for ${e.name}`);
    return true;
  } catch (err) {
    logger.error('[EnquiryMail] Failed to send:', err);
    return false;
  }
}
