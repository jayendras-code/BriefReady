# BriefReady — AI-Powered Client Brief Analyzer

**Turn vague project briefs into clear, actionable requirements.**

BriefReady is an AI-powered tool that helps freelancers, developers, and agencies understand client requirements before starting a project.

Users can paste a project brief and receive structured analysis that identifies confirmed requirements, vague statements, missing information, deliverables, and prioritized questions for the client.

## 🚀 Live Application

- **Frontend:** https://briefready-frontend-neon.vercel.app/
- **Backend API:** https://briefready-api-iota.vercel.app/
- **API Documentation:** https://briefready-api-iota.vercel.app/docs

## 🎯 Problem Statement

Client briefs often contain vague descriptions, incomplete requirements, and conditional requests. Misunderstanding these details can lead to incorrect assumptions, scope confusion, unnecessary revisions, and project delays.

BriefReady addresses this problem by analyzing client briefs and organizing the information into a structured format before project execution begins.

## ✨ Key Features

- **Confirmed Requirements:** Identifies requirements explicitly stated by the client.
- **Vague Statements:** Highlights unclear or subjective language that needs clarification.
- **Missing Information:** Identifies important details that the client has not provided.
- **Deliverables Checklist:** Separates explicitly requested, conditional, and suggested deliverables.
- **Evidence Traceability:** Connects findings to supporting quotations from the original client brief.
- **Quote Verification:** Checks whether supporting quotations actually exist in the original brief and identifies unverified evidence.
- **Evidence Navigation:** Allows users to locate and highlight the original quotation directly in the submitted brief.
- **Assumption Prevention:** Uses strict analysis instructions and evidence validation to avoid presenting assumptions or suggestions as confirmed client requirements.
- **Prioritized Client Questions:** Generates High, Medium, and Low priority questions based on their impact on project scope, budget, functionality, and deadlines.
- **Editable Results:** Allows users to edit generated findings and deliverables.
- **Copy Results:** Copies the complete analysis for further use.

## 🆕 Round 3 Improvements

Round 3 focuses on improving the reliability and usefulness of AI-generated brief analysis through three major enhancements.

### 1. Evidence Traceability and Quote Verification

- Matches AI-generated supporting quotations against the original client brief.
- Records the character positions of verified quotations.
- Flags unsupported quotations instead of treating them as verified evidence.
- Provides a View in original brief feature to highlight the corresponding text.

### 2. Stronger Assumption Prevention

- Distinguishes explicitly confirmed requirements from conditional features and suggestions.
- Prevents assumptions about functionality that the client has not requested.
- Ensures unsupported deliverables are classified as suggestions requiring client approval.
- Uses stricter instructions to reduce invented requirements and scope misunderstandings.

### 3. Better Question Prioritization

- Prioritizes questions according to their impact on project scope, budget, functionality, and deadlines.
- Identifies unresolved decisions about conditional features.
- Separates important project decisions from non-blocking preferences.
- Organizes questions into High, Medium, and Low priority levels.

## 🛠️ Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI |
| AI Integration | Google Gemini API |
| Data Validation | Pydantic |
| Deployment | Vercel |
| Version Control | Git and GitHub |

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/jayendras-code/BriefReady.git
cd BriefReady
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

Activate it on Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the project root directory.

Add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Never commit your `.env` file or expose your API key publicly.

### 5. Start the backend

From the project root, run:

```bash
uvicorn backend.main:app --reload
```

The backend will run at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 6. Run the frontend

Open a separate terminal:

```bash
cd frontend
python -m http.server 5500
```

Open:

`http://localhost:5500`

**Note:** The frontend's API URL must point to your local backend (`http://127.0.0.1:8000/analyze`) when testing the complete application locally. The deployed frontend points to the production API.

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `GEMINI_API_KEY` | API key used for Gemini integration |

## 📁 Project Structure

```text
BriefReady/
│
├── backend/
│   └── main.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .env                 # Local only; do not commit
├── .gitignore
├── requirements.txt
├── pyproject.toml
└── README.md
```

## 🔮 Future Improvements

- Export analysis results as PDF.
- Support additional languages.
- Add project-specific analysis templates.
- Maintain analysis history.
- Improve analysis consistency across different types of client briefs.

## 👨‍💻 Developed By

**ClarityForge**

Built for **CodeAstra India 2026**.

**GitHub:** https://github.com/jayendras-code/BriefReady

---

*BriefReady helps teams clarify expectations before they build.*