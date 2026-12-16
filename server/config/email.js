const nodemailer = require("nodemailer");

let transporter;

const configureEmail = async () => {
  try {
    const testAccount = await nodemailer.createTestAccount();

    transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });

    console.log("Test email service configured successfully");
  } catch (error) {
    console.error("Email configuration failed:", error.message);
  }
};

const sendTestEmail = async ({ to, subject, html }) => {
  if (!transporter) {
    throw new Error("Email service is not configured");
  }

  const info = await transporter.sendMail({
    from: '"THE HOUSE" <the-house@gmail.com>',
    to,
    subject,
    html,
  });

  console.log("Email preview:", nodemailer.getTestMessageUrl(info));

  return info;
};

module.exports = {
  configureEmail,
  sendTestEmail,
};