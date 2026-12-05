# BriefReady — AI-Powered Client Brief Analyzer

**Turn vague project briefs into clear, actionable requirements.**

BriefReady is an AI-powered tool that helps freelancers, developers, and agencies understand client requirements before starting a project.

Users can paste a project brief and receive structured analysis that identifies confirmed requirements, vague statements, missing information, suggested deliverables, and prioritized questions for the client.

## 🚀 Live Application

- **Frontend:** https://briefready-frontend-neon.vercel.app/
- **Backend API:** https://briefready-api-iota.vercel.app/
- **API Documentation:** https://briefready-api-iota.vercel.app/docs

## 🎯 Problem Statement

Client briefs often contain vague descriptions, incomplete requirements, and conditional requests. Misunderstanding these details can lead to incorrect assumptions, scope confusion, and unnecessary revisions.

BriefReady addresses this problem by analyzing client briefs and organizing the information into a structured format before project execution begins.

## ✨ Key Features

- **Confirmed Requirements:** Identifies requirements explicitly stated by the client.
- **Vague Statements:** Highlights unclear or subjective language.
- **Missing Information:** Identifies important details that the client has not provided.
- **Deliverables Checklist:** Separates explicitly requested, conditional, and suggested deliverables.
- **Evidence Traceability:** Connects findings to relevant quotes from the original brief.
- **Prioritized Client Questions:** Generates High, Medium, and Low priority questions.
- **Editable Results:** Allows users to edit generated findings and deliverables.
- **Copy Results:** Copies the complete analysis for further use.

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

```powershell
cd frontend
python -m http.server 5500
```

Open:

`http://localhost:5500`

**Note:** The frontend's API URL must point to your local backend (`http://127.0.0.1:8000/analyze`) when testing the complete application locally. The deployed frontend currently points to the production API.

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
├── .env
├── .gitignore
├── requirements.txt
├── pyproject.toml
└── README.md
```

## 🔮 Future Improvements

- Export analysis as PDF.
- Support additional languages.
- Improve evidence verification and requirement classification.
- Add project-specific analysis templates.
- Maintain analysis history.

## 👨‍💻 Developed By

**ClarityForge**

Built for CodeAstra India 2026.

**GitHub:** https://github.com/jayendras-code/BriefReady

---

*BriefReady helps teams clarify expectations before they build.*