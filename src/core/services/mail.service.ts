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
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Reset Password</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #0b0b0d; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #0b0b0d; padding: 40px 20px;">
            <tr>
              <td align="center">
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 500px; background-color: #18181b; border-radius: 12px; overflow: hidden; border: 1px solid #27272a; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.3);">
                  <!-- Header with Logo -->
                  <tr>
                    <td align="center" style="padding: 40px 40px 20px 40px;">
                      <table border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td style="padding-right: 12px;">
                            <img src="${process.env.FRONTEND_URL || 'http://localhost:5173'}/logo-email.png" width="32" height="32" alt="Context Logo" style="display: block; border: 0;" />
                          </td>
                          <td>
                            <h1 style="margin: 0; font-size: 24px; font-weight: 700; color: #e0e0e6; letter-spacing: -0.02em;">Context.</h1>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  
                  <!-- Body -->
                  <tr>
                    <td style="padding: 10px 40px 40px 40px;">
                      <h2 style="margin: 0 0 16px 0; font-size: 20px; font-weight: 600; color: #ffffff; text-align: center;">Password Reset Request</h2>
                      <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 24px; color: #a1a1aa; text-align: center;">
                        We received a request to reset the password for your Context account. Click the button below to set a new password.
                      </p>
                      
                      <!-- Button -->
                      <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td align="center">
                            <a href="${resetUrl}" style="display: inline-block; padding: 14px 32px; background-color: #8b5cf6; color: #ffffff; font-size: 16px; font-weight: 600; text-decoration: none; border-radius: 8px; box-shadow: 0 4px 14px 0 rgba(139, 92, 246, 0.39);">Reset Password</a>
                          </td>
                        </tr>
                      </table>
                      
                      <p style="margin: 32px 0 0 0; font-size: 14px; line-height: 20px; color: #71717a; text-align: center;">
                        This link will expire in 1 hour. If you didn't request a password reset, you can safely ignore this email.
                      </p>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td align="center" style="padding: 24px 40px; background-color: #121214; border-top: 1px solid #27272a;">
                      <p style="margin: 0; font-size: 12px; color: #52525b;">
                        © ${new Date().getFullYear()} Context. All rights reserved.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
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

export const sendVerificationEmail = async (email: string, verificationToken: string) => {
  const verifyUrl = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/verify-email?token=${verificationToken}`

  try {
    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'support@yourdomain.com',
      to: email,
      subject: 'Verify your Context email address',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Verify Email</title>
        </head>
        <body style="margin: 0; padding: 0; background-color: #0b0b0d; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
          <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #0b0b0d; padding: 40px 20px;">
            <tr>
              <td align="center">
                <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 500px; background-color: #18181b; border-radius: 12px; overflow: hidden; border: 1px solid #27272a; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.3);">
                  <!-- Header with Logo -->
                  <tr>
                    <td align="center" style="padding: 40px 40px 20px 40px;">
                      <table border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td style="padding-right: 12px;">
                            <img src="${process.env.FRONTEND_URL || 'http://localhost:5173'}/logo-email.png" width="32" height="32" alt="Context Logo" style="display: block; border: 0;" />
                          </td>
                          <td>
                            <h1 style="margin: 0; font-size: 24px; font-weight: 700; color: #e0e0e6; letter-spacing: -0.02em;">Context.</h1>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  
                  <!-- Body -->
                  <tr>
                    <td style="padding: 10px 40px 40px 40px;">
                      <h2 style="margin: 0 0 16px 0; font-size: 20px; font-weight: 600; color: #ffffff; text-align: center;">Verify your email address</h2>
                      <p style="margin: 0 0 24px 0; font-size: 16px; line-height: 24px; color: #a1a1aa; text-align: center;">
                        Thanks for signing up! Please click the button below to verify your email address and activate your account.
                      </p>
                      
                      <!-- Button -->
                      <table width="100%" border="0" cellspacing="0" cellpadding="0">
                        <tr>
                          <td align="center">
                            <a href="${verifyUrl}" style="display: inline-block; padding: 14px 32px; background-color: #8b5cf6; color: #ffffff; font-size: 16px; font-weight: 600; text-decoration: none; border-radius: 8px; box-shadow: 0 4px 14px 0 rgba(139, 92, 246, 0.39);">Verify Email Address</a>
                          </td>
                        </tr>
                      </table>
                      
                      <p style="margin: 32px 0 0 0; font-size: 14px; line-height: 20px; color: #71717a; text-align: center;">
                        This link will expire in 24 hours. If you didn't create an account on Context, you can safely ignore this email.
                      </p>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td align="center" style="padding: 24px 40px; background-color: #121214; border-top: 1px solid #27272a;">
                      <p style="margin: 0; font-size: 12px; color: #52525b;">
                        © ${new Date().getFullYear()} Context. All rights reserved.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `
    })

    if (error) {
      console.error('[MailService] Resend API error:', error)
      throw new Error(error.message)
    }

    console.log(`[MailService] Successfully sent verification email to ${email}`);
  } catch (err) {
    console.error('[MailService] Error sending verification email via Resend:', err)
    throw err
  }
}
