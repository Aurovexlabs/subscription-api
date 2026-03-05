import Subscription from "../models/subscription.model.js";
import { workflowClient } from "../utils/upstash.js";
import { ENV } from "../utils/env.js";

/* ---------------- CREATE SUBSCRIPTION ---------------- */

export const createSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.create({
      ...req.body,
      user: req.user._id,
    });

    await workflowClient.trigger({
      url: `${ENV.SERVER_URL}/api/v1/workflows/subscription/reminder`,
      body: {
        subscriptionId: subscription._id.toString(),
      },
      headers: {
        "content-type": "application/json",
      },
      retries: 0, // ✅ correct option name
    });

    res.status(201).json({
      success: true,
      data: subscription,
    });
  } catch (error) {
    next(error);
  }
};

/* ---------------- GET USER SUBSCRIPTIONS ---------------- */

export const getUserSubscription = async (req, res, next) => {
  try {
    if (req.user._id.toString() !== req.params.id) {
      return res.status(401).json({
        success: false,
        message: "You are not the owner of this account",
      });
    }

    const subscriptions = await Subscription.find({
      user: req.params.id,
    });

    res.status(200).json({
      success: true,
      data: subscriptions,
    });
  } catch (error) {
    next(error);
  }
};
