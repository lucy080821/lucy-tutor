// Gửi thư qua SMTP bất kỳ (Gmail: SMTP_USER = địa chỉ Gmail, SMTP_PASS = mật khẩu ứng dụng 16 ký tự).
const nodemailer = require('nodemailer');

const { SMTP_USER, SMTP_PASS, SMTP_HOST = 'smtp.gmail.com' } = process.env;
const port = Number(process.env.SMTP_PORT) || 465;
const transport = SMTP_USER && SMTP_PASS
  ? nodemailer.createTransport({
    host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS.replace(/\s/g, '') }, // Google hiện mật khẩu ứng dụng thành 4 nhóm có dấu cách
    connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
  })
  : null;

const mailReady = () => !!transport;
const sendMail = (message) => transport.sendMail({ from: { name: 'Lucy Tutor', address: process.env.SMTP_FROM || SMTP_USER }, ...message });

module.exports = { mailReady, sendMail };
