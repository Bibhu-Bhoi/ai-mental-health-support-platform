# Use Cases – AI-Enabled Mental Health Platform

## UC-01: Student Registers

**Actors**: Student  
**Preconditions**: Student has a valid institutional email.  

**Main Flow**:
1. Student opens the platform and navigates to Register page.
2. Student enters name, email, password, optionally department/year.
3. System validates input and creates a `User` with role=student.
4. System confirms registration and optionally auto-logins.

**Postconditions**:
- New student account is created in database.

---

## UC-02: Student Logs In

**Actors**: Student  

**Main Flow**:
1. Student navigates to Login page.
2. Enters email and password.
3. Backend verifies credentials.
4. System returns JWT token.
5. Client stores token and redirects to Student Dashboard.

**Alternate Flow**:
- Invalid credentials → show error message.

---

## UC-03: Student Chats with AI Bot

**Actors**: Student, AI Service  

**Main Flow**:
1. Student opens Chat page.
2. Types a message and clicks Send.
3. Frontend calls `/api/chat/send` with text and JWT.
4. Backend forwards text to AI service (`/api/v1/analyze-text`).
5. AI service returns emotion, moodScore, riskScore, and reply.
6. Backend saves `ChatMessage` and updates `MoodLog`.  
7. Backend returns bot reply to frontend.
8. UI displays the conversation.

**Postconditions**:
- Chat messages stored, mood log updated, risk alert may be created.

---

## UC-04: Student Writes Journal Entry

**Actors**: Student, AI Service  

**Main Flow**:
1. Student opens Journal page.
2. Writes a private entry and clicks Save.
3. Backend calls AI service `/api/v1/analyze-journal`.
4. AI returns sentiment, sentimentScore, cognitiveFlags, riskScore.
5. Backend stores the entry in `JournalEntry`.
6. If riskScore is high, system creates a `RiskAlert`.

---

## UC-05: Student Takes PHQ-9 Test

**Actors**: Student, AI Service  

**Main Flow**:
1. Student opens Tests page → selects PHQ-9.
2. Answers 9 questions with scale 0–3.
3. Frontend sends answers to `/api/tests/phq9`.
4. Backend calculates score and severity with `tests.service`.
5. Backend calls AI service `/api/v1/score-test` for risk_score.
6. Backend stores `TestResult`.
7. UI shows score and severity (e.g., moderate depression).

---

## UC-06: Counselor Reviews Alerts

**Actors**: Counselor  

**Main Flow**:
1. Counselor logs in and opens Alerts dashboard.
2. System shows list of pending `RiskAlert` with student details.
3. Counselor clicks an alert and views student history (optional).
4. Counselor updates status to `reviewed` or `resolved`.

---

## UC-07: Admin Manages Users

**Actors**: Admin  

**Main Flow**:
1. Admin logs in and opens Admin dashboard.
2. Admin views list of users with roles.
3. Admin can change role (e.g., promote user to counselor).
4. System updates user record in `User` collection.
