const nodemailer = require("nodemailer");

const sendEmail = async (email,subject,message) =>{
    try {
         //setupr for email send

         const transporter = nodemailer.createTransport({
            host:process.env.SMTP_HOST,
            port:Number(process.env.SMTP_PORT) || 587,
            secure:false,
            auth:{
                user:process.env.USER_EMAIL,
                pass:process.env.USER_PASS,
            },
         });

         // what we will send 

         const mailOptions = {
            from:`${process.env.USER_EMAIL}`,
            to:email,
            subject:subject,
            text:message,
         } ;


         const info  = await transporter.sendMail(mailOptions);

         console.log("Email is sent:",info.messageId);
    } catch (error) {
        console.error("Email not sent",error.message);
    }
};


module.exports = sendEmail;