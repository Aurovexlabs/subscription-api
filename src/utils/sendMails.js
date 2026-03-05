import transporter from "./nodemailer.js";
import { ENV } from "./env.js";
import { subscriptionReminderTemplate } from "../emails/renewalTemplate.js";

export const sendReminderEmail = async (
  name,
  email,
  subscriptionName,
  renewalDate,
  daysLeft,
) => {
  try {
    if (!name || !email || !subscriptionName || !renewalDate || !daysLeft) {
      throw new Error("Missing parameters to send reminder email.");
    }

    const subjectMap = {
      7: "🟢 Reminder: Your subscription renews in 7 days",
      5: "🟡 Important: Your subscription renews in 5 days",
      2: "🟠 Urgent: Your subscription renews in 2 days",
      1: "🔴 Final reminder: Your subscription renews tomorrow",
    };

    const subject =
      subjectMap[daysLeft] ||
      `🔔 Reminder: Your ${subscriptionName} subscription is renewing soon`;

    const mailOptions = {
      from: `"SubDup" <${ENV.EMAIL_USER}>`,
      to: email,
      subject,
      html: subscriptionReminderTemplate({
        name,
        email,
        subscriptionName,
        renewalDate,
        daysLeft, // ✅ critical
      }),
    };

    await transporter.sendMail(mailOptions);

    console.log(`✅ ${daysLeft}-day reminder email sent to ${email}`);
  } catch (error) {
    console.error("❌ Error sending reminder email:", error.message);
  }
};
