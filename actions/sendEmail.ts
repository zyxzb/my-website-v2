'use server';

import nodemailer from 'nodemailer';
import { z } from 'zod';

import { contactSchema } from '@/lib/contact';

const formSchema = contactSchema.extend({
  gRecaptchaToken: z.string().trim().min(1),
});

type SendResult = 'sent' | 'invalid' | 'verificationFailed' | 'sendFailed';

export const sendEmail = async (formData: unknown): Promise<SendResult> => {
  const parsed = formSchema.safeParse(formData);

  if (!parsed.success) {
    return 'invalid';
  }

  const { firstName, lastName, email, phone, message, gRecaptchaToken } =
    parsed.data;

  try {
    const body = new URLSearchParams({
      secret: process.env.RECAPTCHA_SECRET_KEY!,
      response: gRecaptchaToken,
    });

    const recaptchaResponse = await fetch(
      'https://www.google.com/recaptcha/api/siteverify',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: body.toString(),
        cache: 'no-store',
      },
    );

    if (!recaptchaResponse.ok) {
      return 'verificationFailed';
    }

    const verification = await recaptchaResponse.json();
    if (
      verification?.success !== true ||
      verification.action !== 'inquirySubmit' ||
      typeof verification.score !== 'number' ||
      verification.score < 0.5
    ) {
      return 'verificationFailed';
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.NEXT_GMAIL_EMAIL_ADDRESS,
        pass: process.env.NEXT_GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: email,
      to: process.env.NEXT_GMAIL_EMAIL_ADDRESS,
      replyTo: email,
      subject: 'Nowa wiadomość ze strony internetowej!',
      text: [
        `Imię: ${firstName}`,
        lastName && `Nazwisko: ${lastName}`,
        `E-mail: ${email}`,
        phone && `Telefon: ${phone}`,
        `\nWiadomość:\n${message}`,
      ]
        .filter(Boolean)
        .join('\n'),
    });

    return 'sent';
  } catch {
    return 'sendFailed';
  }
};
