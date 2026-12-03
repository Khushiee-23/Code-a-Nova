// import nodemailer from "nodemailer";

// const transporter = nodemailer.createTransport({
//     host: "smtp.gmail.com",
//     port: 465,
//     secure: true,

//     auth: {
//         user: process.env.EMAIL_USER,
//         pass: process.env.EMAIL_PASS,
//     },

//     connectionTimeout: 20000,
//     greetingTimeout: 20000,
//     socketTimeout: 20000,
// });

// export const sendEmail = async({
//     to,
//     cc,
//     bcc,
//     subject,
//     html,
// }) => {
//     if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
//         throw new Error(
//             "Missing EMAIL_USER or EMAIL_PASS environment variables"
//         );
//     }

//     const emailInfo = await transporter.sendMail({
//         from: `"Code-a-Nova" <${process.env.EMAIL_USER}>`,
//         to,
//         ...(cc ? { cc } : {}),
//         ...(bcc ? { bcc } : {}),
//         subject,
//         html,
//     });

//     return emailInfo;
// };

// export default transporter;