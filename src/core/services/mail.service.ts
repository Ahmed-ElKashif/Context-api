import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

console.log(`[MailService] Initialized with Resend`);

export const sendResetPasswordEmail = async (email: string, resetToken: string) => {
  const resetUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/reset-password?token=${resetToken}`

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'support@yourdomain.com',
      to: email,
      subject: 'Reset your Context Password',
      html: `
        <h2>Password Reset Request</h2>
        <p>We received a request to reset your password. Click the link below to set a new password:</p>
        <a href="${resetUrl}" style="padding: 10px 20px; background-color: #3b82f6; color: white; text-decoration: none; border-radius: 5px;">Reset Password</a>
        <p>This link is valid for 1 hour. If you didn't request this, you can safely ignore this email.</p>
      `
    })

    if (error) {
      console.error('[MailService] Resend API error:', error)
      throw new Error(error.message)
    }

    console.log(`[MailService] Successfully sent password reset email to ${email}`);
  } catch (err) {
    console.error('[MailService] Error sending email via Resend:', err)
    throw err
  }
}
