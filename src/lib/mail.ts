import nodemailer from 'nodemailer';

const isMailConfigured =
  process.env.SMTP_HOST &&
  process.env.SMTP_PORT &&
  process.env.SMTP_USER &&
  process.env.SMTP_PASS;

let transporter: nodemailer.Transporter | null = null;

if (isMailConfigured) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

interface SendMailParams {
  to: string;
  subject: string;
  text: string;
  html: string;
}

export async function sendEmail({ to, subject, text, html }: SendMailParams): Promise<boolean> {
  const from = process.env.SMTP_FROM || '"SLNS Events" <no-reply@slnsevents.com>';

  if (transporter) {
    try {
      await transporter.sendMail({
        from,
        to,
        subject,
        text,
        html,
      });
      console.log(`[Email] Sent email successfully to ${to}`);
      return true;
    } catch (error) {
      console.error('[Email Error] Failed to send email:', error);
      return false;
    }
  } else {
    console.log(`
============================================================
[MOCK EMAIL LOG]
From: ${from}
To: ${to}
Subject: ${subject}
Text Content:
${text}
============================================================
    `);
    return true;
  }
}
