# Subscription API

A REST API for tracking recurring subscriptions and helping users stay ahead of upcoming renewals. Users can create an account, sign in, record subscription details, and retrieve their own subscriptions. The service schedules email reminders for active subscriptions 7, 5, 2, and 1 day before renewal.

## Features

- Account registration and sign-in with JWT-based authentication
- Create subscriptions with a name, price, billing frequency, category, payment method, and renewal dates
- Automatically calculate a renewal date when one is not provided
- Retrieve subscriptions belonging to the authenticated user
- Schedule renewal reminders through Upstash Workflow and send them by email
- MongoDB persistence, with Arcjet middleware included in the request pipeline

## API overview

Routes are prefixed with `/api/v1`:

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/auth/sign-up` | Create an account |
| `POST` | `/auth/sign-in` | Sign in and receive an authentication token |
| `POST` | `/auth/sign-out` | Sign-out route |
| `POST` | `/subscriptions` | Create a subscription (authentication required) |
| `GET` | `/subscriptions/user/:id` | List a user's subscriptions (authentication required; users can access their own) |
| `GET` | `/users/:id` | Retrieve a user profile (authentication required) |

## Built with

Node.js, Express, MongoDB with Mongoose, Upstash Workflow, Nodemailer, and Arcjet.
