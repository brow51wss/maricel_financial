import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const ADMIN_EMAIL = 'advisory@maricelfinancial.com'
const FROM_EMAIL = 'Maricel Financial Solutions <advisory@maricelfinancial.com>'

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, service, message } = await req.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    // ── 1. Notification email to Maricel ──────────────────────────────────────
    await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      replyTo: email,
      subject: `New Consultation Request from ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head><meta charset="UTF-8"></head>
        <body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:40px 0;">
            <tr><td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
                <!-- Header -->
                <tr>
                  <td style="background:#111111;padding:32px 40px;">
                    <p style="margin:0;color:#D62B31;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;">Maricel Financial Solutions</p>
                    <h1 style="margin:8px 0 0;color:#ffffff;font-size:22px;font-weight:700;">New Consultation Request</h1>
                  </td>
                </tr>
                <!-- Body -->
                <tr>
                  <td style="padding:36px 40px;">
                    <p style="margin:0 0 24px;color:#6b7280;font-size:14px;">A new inquiry was submitted through your website contact form.</p>

                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;">
                          <p style="margin:0;color:#9ca3af;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Full Name</p>
                          <p style="margin:4px 0 0;color:#111111;font-size:15px;font-weight:600;">${name}</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;">
                          <p style="margin:0;color:#9ca3af;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Email</p>
                          <p style="margin:4px 0 0;color:#D62B31;font-size:15px;"><a href="mailto:${email}" style="color:#D62B31;text-decoration:none;">${email}</a></p>
                        </td>
                      </tr>
                      ${phone ? `
                      <tr>
                        <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;">
                          <p style="margin:0;color:#9ca3af;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Phone</p>
                          <p style="margin:4px 0 0;color:#111111;font-size:15px;"><a href="tel:${phone}" style="color:#111111;text-decoration:none;">${phone}</a></p>
                        </td>
                      </tr>` : ''}
                      ${service ? `
                      <tr>
                        <td style="padding:12px 0;border-bottom:1px solid #f0f0f0;">
                          <p style="margin:0;color:#9ca3af;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Service Interest</p>
                          <p style="margin:4px 0 0;color:#111111;font-size:15px;">${service}</p>
                        </td>
                      </tr>` : ''}
                      <tr>
                        <td style="padding:12px 0;">
                          <p style="margin:0;color:#9ca3af;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Message</p>
                          <p style="margin:8px 0 0;color:#2D2D2D;font-size:14px;line-height:1.7;background:#f9f9f9;border-left:3px solid #D62B31;padding:12px 16px;border-radius:0 8px 8px 0;">${message.replace(/\n/g, '<br>')}</p>
                        </td>
                      </tr>
                    </table>

                    <div style="margin-top:32px;text-align:center;">
                      <a href="mailto:${email}" style="display:inline-block;background:#D62B31;color:#ffffff;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;text-decoration:none;padding:14px 32px;border-radius:10px;">Reply to ${name}</a>
                    </div>
                  </td>
                </tr>
                <!-- Footer -->
                <tr>
                  <td style="background:#f9f9f9;padding:20px 40px;border-top:1px solid #f0f0f0;">
                    <p style="margin:0;color:#9ca3af;font-size:12px;text-align:center;">This email was sent from the contact form at <a href="https://www.maricelfinancial.com" style="color:#D62B31;text-decoration:none;">maricelfinancial.com</a></p>
                  </td>
                </tr>
              </table>
            </td></tr>
          </table>
        </body>
        </html>
      `,
    })

    // ── 2. Confirmation email to visitor ─────────────────────────────────────
    await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: `We received your message, ${name.split(' ')[0]}! 🎉`,
      html: `
        <!DOCTYPE html>
        <html>
        <head><meta charset="UTF-8"></head>
        <body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:40px 0;">
            <tr><td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
                <!-- Header -->
                <tr>
                  <td style="background:#111111;padding:40px;text-align:center;">
                    <p style="margin:0 0 8px;color:#D62B31;font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;">FA Maricel Escobido</p>
                    <h1 style="margin:0;color:#ffffff;font-size:26px;font-weight:700;line-height:1.3;">Thank you, ${name.split(' ')[0]}!</h1>
                    <p style="margin:12px 0 0;color:#94a3b8;font-size:14px;">Your message has been received.</p>
                  </td>
                </tr>
                <!-- Body -->
                <tr>
                  <td style="padding:40px;">
                    <p style="margin:0 0 16px;color:#2D2D2D;font-size:15px;line-height:1.7;">
                      Hi <strong>${name.split(' ')[0]}</strong>,
                    </p>
                    <p style="margin:0 0 16px;color:#6b7280;font-size:14px;line-height:1.7;">
                      Thank you for reaching out to <strong>Maricel Financial Solutions</strong>. I've received your inquiry and will personally review it and get back to you as soon as possible — typically within <strong>24 hours</strong>.
                    </p>
                    <p style="margin:0 0 24px;color:#6b7280;font-size:14px;line-height:1.7;">
                      In the meantime, if you'd like to book a time directly, feel free to use my scheduling link below.
                    </p>

                    <div style="text-align:center;margin:32px 0;">
                      <a href="https://cal.com/maricelescobido/free-consultation" style="display:inline-block;background:#D62B31;color:#ffffff;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;text-decoration:none;padding:14px 32px;border-radius:10px;">Book a Free Consultation</a>
                    </div>

                    <!-- Summary -->
                    <div style="background:#f9f9f9;border-radius:10px;padding:20px 24px;margin-top:8px;">
                      <p style="margin:0 0 12px;color:#9ca3af;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;">Your Submission Summary</p>
                      <p style="margin:0 0 6px;color:#2D2D2D;font-size:13px;"><strong>Name:</strong> ${name}</p>
                      <p style="margin:0 0 6px;color:#2D2D2D;font-size:13px;"><strong>Email:</strong> ${email}</p>
                      ${phone ? `<p style="margin:0 0 6px;color:#2D2D2D;font-size:13px;"><strong>Phone:</strong> ${phone}</p>` : ''}
                      ${service ? `<p style="margin:0 0 6px;color:#2D2D2D;font-size:13px;"><strong>Service:</strong> ${service}</p>` : ''}
                    </div>
                  </td>
                </tr>
                <!-- Sign-off -->
                <tr>
                  <td style="padding:0 40px 36px;">
                    <p style="margin:24px 0 4px;color:#2D2D2D;font-size:14px;">Warmly,</p>
                    <p style="margin:0;color:#111111;font-size:15px;font-weight:700;">Maricel Escobido</p>
                    <p style="margin:2px 0 0;color:#D62B31;font-size:12px;">AIA Philippines Unit Manager · Licensed Financial Advisor</p>
                    <p style="margin:4px 0 0;color:#9ca3af;font-size:12px;">📞 0908 874 0218 · <a href="mailto:maricel-l.escobido@aia.com.ph" style="color:#9ca3af;text-decoration:none;">maricel-l.escobido@aia.com.ph</a></p>
                  </td>
                </tr>
                <!-- Footer -->
                <tr>
                  <td style="background:#f9f9f9;padding:20px 40px;border-top:1px solid #f0f0f0;">
                    <p style="margin:0;color:#9ca3af;font-size:12px;text-align:center;">
                      <a href="https://www.maricelfinancial.com" style="color:#D62B31;text-decoration:none;">maricelfinancial.com</a> · Heritage Homes, Marilao, Philippines 3019
                    </p>
                    <p style="margin:8px 0 0;color:#c4c4c4;font-size:11px;text-align:center;">You received this because you submitted a form on our website.</p>
                  </td>
                </tr>
              </table>
            </td></tr>
          </table>
        </body>
        </html>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Resend error:', error)
    return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 })
  }
}
