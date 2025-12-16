# Software Requirements Specification (SRS)
## Project: AI-Enabled Mental Health & Emotional Support Platform

### 1. Introduction

#### 1.1 Purpose
This SRS describes the functional and non-functional requirements of the **AI-Enabled Mental Health & Emotional Support Platform** for college students. The system provides:

- AI-assisted chat for emotional support
- NLP-based emotion and mood prediction
- Risk detection for suicidal or self-harm tendencies
- Dashboards for students, counselors, and admins

This document is intended for:
- Developers (frontend, backend, AI/ML)
- Project guides and evaluators
- Potential researchers extending the system

#### 1.2 Scope
The system is a **web application** with 3 primary roles:

1. **Student**
   - Chat with AI emotional support bot
   - Maintain a private mental health journal
   - View mood trends and analytics
   - Take standardized tests (PHQ-9, GAD-7)

2. **Counselor**
   - View high-risk alerts raised by the AI engine
   - Review student history (chat + tests + journal)
   - Mark alerts as reviewed/resolved
   - Add follow-up notes

3. **Admin**
   - Manage users and roles
   - View platform-level analytics
   - Configure educational content/resources

The platform is **not a replacement for clinical treatment** but acts as an early screening and support tool.

#### 1.3 Definitions, Acronyms, Abbreviations

- **NLP** – Natural Language Processing  
- **PHQ-9** – Patient Health Questionnaire (9 items)  
- **GAD-7** – Generalized Anxiety Disorder (7 items)  
- **Risk Alert** – System-generated flag when high-risk text is detected  
- **AI Service** – FastAPI-based microservice performing NLP and scoring

#### 1.4 References
- PHQ-9 and GAD-7 clinical questionnaires
- IEEE paper template (docs/research-paper/ieee-paper.tex)

---

### 2. Overall Description

#### 2.1 Product Perspective
The platform follows a **microservice + web app** architecture:

- **Client (React + Tailwind)** – Single-page app
- **Server (Node.js + Express + MongoDB)** – REST APIs, auth, business logic
- **AI Service (FastAPI + Python)** – NLP, emotion classification, risk scoring
- **MongoDB Atlas** – Central database

Data flow:

1. Student sends a message from UI → Node backend → AI service
2. AI service returns emotion, moodScore, riskScore
3. Backend stores data (ChatMessage, MoodLog, RiskAlert)
4. UI updates student dashboard and counselor alerts

#### 2.2 User Characteristics

- **Students**: basic web/app usage, non-technical.
- **Counselors**: trained in mental health, non-technical.
- **Admin**: institutional IT / faculty, basic technical understanding.

#### 2.3 Constraints

- Must **not provide direct medical advice** or prescriptions.
- Must show **disclaimer** and emergency contact reminder.
- Limited compute resources: use lightweight NLP models / TF-IDF+LogReg.
- Must secure student data (authentication + authorization).

---

### 3. Functional Requirements

#### 3.1 Student Functions

**FR-1**: Student Registration  
- User can register with name, email, password, role=student.

**FR-2**: Login & Auth  
- User logs in with email/password.  
- System issues JWT token for subsequent API calls.

**FR-3**: AI Chat  
- Student sends a message to `/api/chat/send`.  
- System returns AI-generated response, predicted emotion, mood score, and risk score.  
- Messages are stored in `ChatMessage` collection.

**FR-4**: Journal Management  
- Student can create journal entries.  
- Journals are analyzed by AI for sentiment and cognitive patterns.  
- Entries are stored in `JournalEntry`.

**FR-5**: Mood Analytics  
- Student can view a chart of mood score vs. date.  
- System aggregates `MoodLog` entries.

**FR-6**: Standardized Tests  
- Student can take PHQ-9 and GAD-7 questionnaires.  
- System scores them and stores results in `TestResult`.

---

#### 3.2 Counselor Functions

**FR-7**: View Risk Alerts  
- Counselor views a list of `RiskAlert` objects with student name, risk level, source, timestamp.

**FR-8**: Update Alert Status  
- Counselor can mark an alert as `reviewed` or `resolved`.

**FR-9**: Access Student History  
- Counselor can view a student’s chat history, test results, and journal summaries (controlled by role and consent).

---

#### 3.3 Admin Functions

**FR-10**: User Management  
- Admin can list all users, filter by role, and update roles (student/counselor/admin).

**FR-11**: Content Management  
- Admin can manage `ContentResource` (articles, videos, coping strategies).

**FR-12**: System Analytics  
- Admin can see aggregate stats: total users, active sessions, average scores, number of high-risk alerts.

---

### 4. Non-Functional Requirements

#### 4.1 Performance

- Average API response for chat + AI call: **< 2 seconds** under normal load.
- System should support at least **50 concurrent users** in a college setting.

#### 4.2 Security

- JWT-based authentication.
- Passwords stored as bcrypt hashes.
- Role-based authorization (student, counselor, admin).

#### 4.3 Usability

- Mobile-responsive UI.
- Simple navigation: Dashboard, Chat, Journal, Tests, Analytics.

#### 4.4 Reliability & Availability

- Should handle AI service unavailability gracefully (fallback responses).
- Database errors should show user-friendly message, not crashes.

#### 4.5 Maintainability

- Backend and AI separated into different services.
- Clear folder structure for controllers, services, models, and notebooks.

---

### 5. External Interface Requirements

- **REST API**: JSON request/response.
- **Browser-based UI**: HTML/CSS/JS (React).
- **AI Service API**:
  - `POST /api/v1/analyze-text`
  - `POST /api/v1/analyze-journal`
  - `POST /api/v1/score-test`

---

### 6. Assumptions and Dependencies

- Users have stable internet and modern browsers.
- Institution provides verified counselors for alert handling.
- MongoDB Atlas connection is properly configured.
