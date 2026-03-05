import dayjs from "dayjs";
import { serve } from "@upstash/workflow/express";
import Subscription from "../models/subscription.model.js";
import { sendReminderEmail } from "../utils/sendMails.js";

const REMINDERS = [7, 5, 2, 1];

export const sendReminders = serve(async (context) => {
  const { subscriptionId } = context.requestPayload;

  if (!subscriptionId) {
    console.log("No subscriptionId provided.");
    return;
  }

  const subscription = await fetchSubscription(context, subscriptionId);

  if (!subscription || subscription.status !== "active") return;

  const renewalDate = dayjs(subscription.renewalDate);

  if (renewalDate.isBefore(dayjs())) {
    console.log(
      `Renewal date for subscription ${subscriptionId} has already passed.`,
    );
    return;
  }

  for (const daysBefore of REMINDERS) {
    const reminderDate = renewalDate.subtract(daysBefore, "day");

    if (reminderDate.isAfter(dayjs())) {
      await sleepUntilReminder(
        context,
        `reminder_${daysBefore}_days`,
        reminderDate,
      );

      await triggerReminder(
        context,
        `reminder_${daysBefore}_days`,
        subscription,
        daysBefore, // ✅ PASS IT HERE
      );
    }
  }
});

/* ---------------- HELPERS ---------------- */

const fetchSubscription = async (context, subscriptionId) => {
  return context.run("get-subscription", async () => {
    return Subscription.findById(subscriptionId).populate("user", "name email");
  });
};

const sleepUntilReminder = async (context, label, date) => {
  console.log(`Sleeping until ${label}: ${date.toISOString()}`);
  await context.sleepUntil(label, date.toDate());
};

const triggerReminder = async (context, label, subscription, daysBefore) => {
  return context.run(label, async () => {
    console.log(
      `Triggering ${label} reminder (${daysBefore} days left) for ${subscription.user.email}`,
    );

    await sendReminderEmail(
      subscription.user.name,
      subscription.user.email,
      subscription.name,
      dayjs(subscription.renewalDate).format("DD MMMM YYYY"),
      daysBefore, // ✅ NOW DEFINED
    );
  });
};
