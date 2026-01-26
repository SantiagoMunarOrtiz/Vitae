// Placeholder for Resend SDK - In production, you would npm install resend
// import { Resend } from 'resend';
// const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async ({ to, subject, html }) => {
  if (!process.env.RESEND_API_KEY) {
    console.log('⚠️ RESEND_API_KEY not found. Simulating email send.');
    console.log(`To: ${to}, Subject: ${subject}`);
    return { success: true, message: 'Email simulated' };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: 'Videcol <onboarding@resend.dev>', // Update with verified domain
        to,
        subject,
        html,
      })
    });

    if (!res.ok) throw new Error('Failed to send email');
    return { success: true };
  } catch (error) {
    console.error('Email Error:', error);
    return { success: false, error };
  }
};
