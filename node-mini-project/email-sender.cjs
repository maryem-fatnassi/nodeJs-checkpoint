
const nodemailer = require("nodemailer");


const transporter = nodemailer.createTransport({
  service: "gmail", 
  auth: {
  user: "biretk@gmail.com",       // ضع بريدك Gmail هنا
  pass: "abcdabcdabcdabcd"         // ضع App Password اللي انشأته هنا (16 حرف)
}
});

const mailOptions = {
  from: "votreemail@gmail.com",
  to: "destinataire@gmail.com", 
  subject: "Test Node.js Email",
  text: "Hello depuis Node.js !"
};

// إرسال الإيميل
transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.log("Erreur :", err);
  } else {
    console.log("Email envoyé :", info.response);
  }
});