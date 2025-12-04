const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  try {
  
    const transporter = nodemailer.createTransport({
    // 1. Use the 'service' option and set it to 'gmail'
    service: 'gmail', 
    auth: {
        // 2. Your full Gmail email address
        user: process.env.EMAIL_USER, 
        // 3. IMPORTANT: Use a Gmail App Password, NOT your regular password
        pass: process.env.EMAIL_PASSWORD 
    }
});

    // Email options
    const mailOptions = {
      from: `"33ResearchLabs" <${process.env.EMAIL_FROM}>`,
      to: options.email,
      subject: options.subject,
      html: options.message
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    
    console.log(`✓ Email sent: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error(`✗ Email Error: ${error.message}`);
    throw new Error('Email could not be sent');
  }
};

module.exports = sendEmail;