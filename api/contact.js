// Vercel Serverless Function for Contact Form
import nodemailer from 'nodemailer';

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const createTransporter = () => {
  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER || 'kalanam890@gmail.com',
      pass: process.env.EMAIL_APP_PASSWORD,
    },
  });
};

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export default async function handler(req, res) {
  Object.entries(corsHeaders).forEach(([key, value]) => res.setHeader(key, value));

  if (req.method === 'OPTIONS') {
    return res.status(200).json({});
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, subject, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({
        error: 'Missing required fields: name, email, and message are required',
      });
    }

    const cleanName = String(name).trim().slice(0, 120);
    const cleanEmail = String(email).trim().slice(0, 200);
    const cleanSubject = String(subject || 'No Subject').trim().slice(0, 200);
    const cleanMessage = String(message).trim().slice(0, 5000);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    const safeName = escapeHtml(cleanName);
    const safeEmail = escapeHtml(cleanEmail);
    const safeSubject = escapeHtml(cleanSubject);
    const safeMessage = escapeHtml(cleanMessage);
    const submittedAt = new Date().toLocaleString();

    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_USER || 'kalanam890@gmail.com',
      to: 'kalanam890@gmail.com',
      replyTo: cleanEmail,
      subject: `Portfolio Contact: ${cleanSubject}`,
      text: [
        'New message from kalanamw.vercel.app contact form',
        '==========================================',
        `From: ${cleanName}`,
        `Email: ${cleanEmail}`,
        `Subject: ${cleanSubject}`,
        '',
        'Message:',
        '------------------------------------------',
        cleanMessage,
        '------------------------------------------',
        `Submitted at: ${submittedAt}`,
      ].join('\n'),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #111114; color: #f5f5f7; border: 1px solid #2a2a30; border-radius: 14px;">
          <h2 style="color: #80EF80; border-bottom: 1px solid #2a2a30; padding-bottom: 12px; margin-top: 0;">
            New Portfolio Contact Submission
          </h2>
          <div style="background: #18181d; padding: 16px; border-radius: 10px; margin: 16px 0;">
            <p style="margin: 6px 0;"><strong>From:</strong> ${safeName}</p>
            <p style="margin: 6px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #80EF80;">${safeEmail}</a></p>
            <p style="margin: 6px 0;"><strong>Subject:</strong> ${safeSubject}</p>
          </div>
          <div style="background: #18181d; padding: 16px; border-left: 3px solid #80EF80; border-radius: 6px; margin: 16px 0;">
            <p style="white-space: pre-wrap; color: #e5e5ea; line-height: 1.6; margin: 0;">${safeMessage}</p>
          </div>
          <p style="font-size: 12px; color: #8e8e93; margin-top: 20px;">
            Submitted: ${escapeHtml(submittedAt)}
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: 'Message sent successfully',
      data: {
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('Error sending email:', error);

    return res.status(500).json({
      error: 'Failed to send message',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
}

export const config = {
  api: {
    bodyParser: true,
  },
};
