require('dotenv').config({ path: '../../.env' })


// console.log(test)
const nodemailer=require("nodemailer")
module.exports=async function(to,subject,text){
    let transporter=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.EMAIL_USER,
            pass:process.env.EMAIL_PASS
            // user:"adhithyan132005@gmail.com",
            // pass:"dogz vcac iyst pbmh"
        }
       

    })
    //  console.log("EMAIL_USER:", process.env.EMAIL_USER);
    //    console.log("EMAIL_PASS:", process.env.EMAIL_PASS);
    await transporter.sendMail({
        from:process.env.EMAIL_USER,
        to:"adhithyanacsus22034@nct.ac.in",
        subject,
        text,
    })
}
