const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    // Check if SMTP credentials are configured or using placeholders
    const isPlaceholder = process.env.SMTP_USER === 'your-email@gmail.com' || !process.env.SMTP_USER || !process.env.SMTP_PASS;

    if (isPlaceholder) {
        console.log('\n' + '⭐'.repeat(25));
        console.warn('🚀 DEVELOPMENT MODE: Email Simulation');
        console.log(`📍 TO:      ${options.email}`);
        console.log(`📋 SUBJECT: ${options.subject}`);

        // Extract OTP from HTML robustly (handling whitespace/newlines)
        const otpMatch = options.html.match(/>\s*(\d{6})\s*</);
        if (otpMatch) {
            console.log(`🔑 OTP CODE: \x1b[33;1m${otpMatch[1]}\x1b[0m`);
            console.log(`\x1b[2m(Enter this code on the reset page)\x1b[0m`);
        } else {
            console.log('📄 HTML content detected but OTP not found in the expected format.');
        }

        console.log('⭐'.repeat(25) + '\n');
        return true;
    }

    // Setup Nodemailer Transporter
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: process.env.SMTP_PORT || 587,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    const mailOptions = {
        from: process.env.EMAIL_FROM || 'KindRaise <noreply@kindraise.org>',
        to: options.email,
        subject: options.subject,
        html: options.html,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log(`Email sent successfully to: ${options.email}`);
        return true;
    } catch (err) {
        console.error('Email sending failed:', err.message);
        return false;
    }
};

const sendDonationReceipt = async (user, donation, fundraiser) => {
    const html = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e1e1e1; border-radius: 12px; background-color: #f9f9f9;">
            <div style="text-align: center; margin-bottom: 20px;">
                <h1 style="color: #7c4dff; margin: 0;">KindRaise</h1>
                <p style="color: #666; font-size: 14px;">Thank you for your kindness!</p>
            </div>
            
            <div style="background-color: #ffffff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.05);">
                <h2 style="color: #333; border-bottom: 2px solid #7c4dff; padding-bottom: 10px; margin-top: 0;">Donation Receipt</h2>
                
                <p style="font-size: 16px; color: #444;">Hi <strong>${user.name}</strong>,</p>
                <p style="font-size: 14px; color: #666; line-height: 1.6;">Your donation to "<strong>${fundraiser.title}</strong>" has been successfully received. Your contribution makes a real difference!</p>
                
                <div style="background-color: #f3f0ff; padding: 15px; border-radius: 6px; margin: 20px 0;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 5px 0; color: #666;">Amount:</td>
                            <td style="padding: 5px 0; text-align: right; font-weight: bold; color: #7c4dff;">₹${donation.amount}</td>
                        </tr>
                        <tr>
                            <td style="padding: 5px 0; color: #666;">Transaction ID:</td>
                            <td style="padding: 5px 0; text-align: right; font-family: monospace; font-size: 13px;">${donation.transactionId}</td>
                        </tr>
                        <tr>
                            <td style="padding: 5px 0; color: #666;">Date:</td>
                            <td style="padding: 5px 0; text-align: right;">${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</td>
                        </tr>
                    </table>
                </div>
                
                <p style="font-size: 13px; color: #888; text-align: center;">Keep this receipt for your records.</p>
            </div>
            
            <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
                <p>© ${new Date().getFullYear()} KindRaise. All rights reserved.</p>
                <p>Helping people, one donation at a time.</p>
            </div>
        </div>
    `;

    await sendEmail({
        email: user.email,
        subject: `KindRaise - Donation Receipt (₹${donation.amount})`,
        html
    });
};

module.exports = {
    sendEmail,
    sendDonationReceipt
};
