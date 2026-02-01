import sendEmail from "./emailService.js";

const sendEmailFun = async ({to, subject, text, html}) => {
  const result = await sendEmail(to, subject, text, html);
  
  if (result.success) {
    console.log("✅ Email sent successfully:", result.messageId);
    return { success: true, messageId: result.messageId };
  } else {
    console.error("❌ Email not sent:", result.error);
    return { success: false, error: result.error };
  }
};

export default sendEmailFun;
