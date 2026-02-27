const nodemailer = require("nodemailer");

async function main() {
  // إنشاء حساب تجريبي مؤقت
  let testAccount = await nodemailer.createTestAccount();

  // إنشاء transporter
  let transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });

  // إعداد الإيميل
  let info = await transporter.sendMail({
    from: '"Node Test" <test@example.com>',
    to: "someone@example.com",
    subject: "Hello",
    text: "Test Node.js Email",
  });

  console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
}

main().catch(console.error);