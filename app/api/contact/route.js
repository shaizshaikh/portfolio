import nodemailer from 'nodemailer'

export async function POST(request) {
  try {
    const { name, email, subject, message } = await request.json()

    if (!name || !email || !message) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    })

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      subject: `Portfolio: ${subject || 'New Message'} - from ${name}`,
      html: `
        <div style="font-family:monospace;background:#050810;color:#e2eaf5;padding:32px;border-radius:8px;">
          <h2 style="color:#00d4ff;margin-bottom:24px;">New Portfolio Message</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="color:#5a7090;padding:8px 0;width:100px;">Name</td>
              <td style="color:#e2eaf5;padding:8px 0;">${name}</td>
            </tr>
            <tr>
              <td style="color:#5a7090;padding:8px 0;">Email</td>
              <td style="color:#00d4ff;padding:8px 0;">${email}</td>
            </tr>
            <tr>
              <td style="color:#5a7090;padding:8px 0;">Subject</td>
              <td style="color:#e2eaf5;padding:8px 0;">${subject || 'No subject'}</td>
            </tr>
            <tr>
              <td style="color:#5a7090;padding:8px 0;vertical-align:top;">Message</td>
              <td style="color:#e2eaf5;padding:8px 0;line-height:1.7;">${message.replace(/\n/g, '<br/>')}</td>
            </tr>
          </table>
          <p style="color:#5a7090;margin-top:32px;font-size:12px;">Sent from your portfolio contact form</p>
        </div>
      `,
    })

    await transporter.sendMail({
      from: `"Shaiz Ali Shaikh" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: `Got your message, ${name}!`,
      html: `
        <div style="font-family:monospace;background:#050810;color:#e2eaf5;padding:32px;border-radius:8px;">
          <h2 style="color:#00d4ff;margin-bottom:16px;">Message received</h2>
          <p style="color:#5a7090;line-height:1.8;">Hey ${name},</p>
          <br/>
          <p style="color:#5a7090;line-height:1.8;">
            Thanks for reaching out! I have received your message and will get back to you as soon as possible.
          </p>
          <br/>
          <p style="color:#5a7090;line-height:1.8;">- Shaiz Ali Shaikh</p>
          <p style="color:#00d4ff;font-size:12px;margin-top:24px;">Cloud and DevOps Learner</p>
        </div>
      `,
    })

    return Response.json({ success: true })

  } catch (error) {
    console.error('Email error:', error)
    return Response.json({ error: 'Failed to send email' }, { status: 500 })
  }
}
