export const subscriptionReminderTemplate = ({
  name,
  email,
  subscriptionName,
  renewalDate,
  daysLeft,
}) => {
  const configs = {
    7: {
      title: "Subscription Renewal Reminder",
      emoji: "🟢",
      color: "#16a34a",
      message:
        "Just a quick reminder that your subscription will be renewing soon. No action is required right now, but feel free to review your details.",
    },
    5: {
      title: "Your Subscription Renews in 5 Days",
      emoji: "🟡",
      color: "#ca8a04",
      message:
        "Your subscription renewal is coming up. Please make sure your payment method is up to date to avoid interruption.",
    },
    2: {
      title: "Urgent: Subscription Renews in 2 Days",
      emoji: "🟠",
      color: "#ea580c",
      message:
        "Your subscription is almost due. Please take a moment to confirm your billing details to prevent service disruption.",
    },
    1: {
      title: "Final Reminder: Subscription Renews Tomorrow",
      emoji: "🔴",
      color: "#dc2626",
      message:
        "This is your final reminder before renewal. Please ensure everything is in order to avoid losing access.",
    },
  };

  const config = configs[daysLeft] || configs[7];

  return `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>${config.title}</title>

<style>
body {
  margin: 0;
  background: #f4f6f8;
  font-family: Arial, Helvetica, sans-serif;
}
.container {
  max-width: 600px;
  margin: 40px auto;
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0,0,0,0.06);
}
.header {
  background: ${config.color};
  color: white;
  padding: 26px;
  text-align: center;
}
.badge {
  display: inline-block;
  padding: 6px 14px;
  background: rgba(255,255,255,0.2);
  border-radius: 999px;
  font-size: 13px;
  margin-top: 10px;
}
.content {
  padding: 28px;
  color: #334155;
  line-height: 1.6;
}
.card {
  background: #f8fafc;
  border-radius: 10px;
  padding: 20px;
  margin: 20px 0;
}
.label {
  font-size: 12px;
  color: #64748b;
}
.value {
  font-weight: bold;
  margin-bottom: 12px;
  color: #0f172a;
}
.btn {
  display: inline-block;
  margin-top: 20px;
  padding: 12px 22px;
  background: ${config.color};
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: bold;
}
.footer {
  text-align: center;
  font-size: 12px;
  color: #94a3b8;
  padding: 18px;
}
</style>
</head>

<body>
<div class="container">

  <div class="header">
    <h1>${config.emoji} ${config.title}</h1>
    <div class="badge">${daysLeft} day(s) remaining</div>
  </div>

  <div class="content">
    <p>Hello <strong>${name}</strong>,</p>
    <p>${config.message}</p>

    <div class="card">
      <p class="label">Subscriber</p>
      <p class="value">${name}</p>

      <p class="label">Email</p>
      <p class="value">${email}</p>

      <p class="label">Subscription</p>
      <p class="value">${subscriptionName}</p>

      <p class="label">Renewal Date</p>
      <p class="value">📅 ${renewalDate}</p>
    </div>

    <a href="#" class="btn">Manage Subscription</a>

    <p style="margin-top: 24px;">
      Best regards,<br/>
      <strong>SubTrack Team</strong>
    </p>
  </div>

  <div class="footer">
    © ${new Date().getFullYear()} SubTrack. All rights reserved.
  </div>

</div>
</body>
</html>
`;
};
