# AI Mental Health & Emotional Support Platform - API Spec (Overview)

This is a high-level overview. You can expand this into full documentation later.

## Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/forgot-password`

## Chat

- `POST /api/chat/send`
- `GET /api/chat/history`

## Journal

- `GET /api/journal`
- `POST /api/journal`

## Tests

- `POST /api/tests/phq9`
- `POST /api/tests/gad7`
- `GET /api/tests/history`

## Analytics

- `GET /api/analytics/mood`
- `GET /api/analytics/overview`

## Alerts

- `GET /api/alerts`
- `PATCH /api/alerts/:id`
