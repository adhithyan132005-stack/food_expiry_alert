require('dotenv').config();
const sendEmail=require("../utils/sendEmail")

async function test(){
    await sendEmail(
        'adhithyan132005@gmail.com',
        "Test Nodemailer",
        "your product is expire soon"
        
    )
    console.log("test email sent!")
}
test()