# BeyondMarks

### AI-Powered Educational Assessment Platform

BeyondMarks is an AI-powered educational assessment platform designed to evaluate students' conceptual understanding rather than relying solely on exact answer matching.

The platform analyzes students' multiple-choice answers and written explanations to assess their understanding of concepts, identify misconceptions, highlight knowledge gaps, and provide constructive feedback.

## 1. Project Objectives

- Evaluate conceptual understanding beyond predefined answers.
- Analyze student explanations using Natural Language Processing (NLP).
- Identify correctly understood and missing concepts.
- Detect common misconceptions and scientific inaccuracies.
- Provide constructive, AI-generated feedback.
- Award partial credit based on conceptual understanding.

## 2. Features

### Implemented Features

- Randomized multiple-choice assessments.
- Written explanations submitted by students.
- Assessment session creation and retrieval.
- Answer saving and assessment progress restoration.
- Controlled assessment exit functionality.
- MongoDB integration for storing questions and assessment data.
- AI-based evaluation of student explanations.
- Lexical similarity analysis using TF-IDF.
- Semantic similarity analysis using Sentence Transformers.
- Contextual evaluation using the Groq API.
- Weighted scoring based on MCQ correctness, concept coverage, explanation accuracy, and misconception handling.
- Results dashboard displaying scores, concepts understood, missing concepts, detected misconceptions, and constructive feedback.

## 3. Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI Evaluation Service | Python, FastAPI |
| Lexical Analysis | TF-IDF, Scikit-learn |
| Semantic Analysis | Sentence Transformers |
| Embedding Model | all-MiniLM-L6-v2 |
| Contextual AI Evaluation | Groq API |
| Scoring | Custom Python Scoring Engine |
| API Communication | Axios |
| Version Control | Git, GitHub |

## 4. Application Architecture

BeyondMarks follows a client-server architecture with a separate Python-based AI evaluation service.

- **Frontend (React + Vite):** Handles the user interface, assessments, answer submission, and results visualization.
- **Backend (Node.js + Express):** Manages API requests, question retrieval, assessment sessions, answer persistence, and database operations.
- **Database (MongoDB Atlas):** Stores assessment questions, reference information, student responses, and evaluation results.
- **AI Evaluation Service (Python + FastAPI):** Performs lexical analysis, semantic similarity analysis, contextual evaluation, and scoring.
- **Groq API:** Provides contextual evaluation of student explanations and helps identify conceptual understanding, missing concepts, misconceptions, and feedback.

### Evaluation Approach

BeyondMarks uses a hybrid evaluation approach combining:

1. **Lexical Analysis:** TF-IDF measures the overlap between student explanations and reference explanations.
2. **Semantic Analysis:** Sentence Transformers generate embeddings to measure semantic similarity and recognize paraphrased explanations.
3. **Contextual Evaluation:** The Groq API analyzes the student's explanation in relation to the reference material, evaluating conceptual understanding and identifying misconceptions.
4. **Weighted Scoring:** A custom Python scoring engine calculates the final score using multiple evaluation criteria.

Similarity scores are supporting signals rather than the sole basis for determining correctness. Contextual evaluation helps assess the actual meaning and scientific accuracy of student explanations.

## 5. Setup and Installation

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- Python 3.10 or later
- Git
- MongoDB Atlas account
- Groq API key

### Step 1: Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/VaradPansare30/BeyondMarks.git
cd BeyondMarks
```

### Step 2: Install Node.js Dependencies

Install the root dependencies:

```bash
npm install
```

Install backend dependencies:

```bash
cd backend
npm install
cd ..
```

Install frontend dependencies:

```bash
cd frontend
npm install
cd ..
```

### Step 3: Configure MongoDB Atlas

1. Log in to your MongoDB Atlas account.
2. Create a cluster or use an existing cluster.
3. Create a database user with the necessary database access.
4. Configure Network Access to allow connections from your machine.
5. Use `BeyondMarks` as the database name.

Inside the `backend` folder, create a file named `.env`.

Add the following configuration:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
ASSESSMENT_QUESTION_COUNT=3
AI_EVALUATOR_URL=http://127.0.0.1:8000
```

Replace `your_mongodb_connection_string` with your MongoDB Atlas connection string. Ensure it connects to the `BeyondMarks` database.

### Step 4: Seed the Database

From the project root directory, execute:

```bash
npm run seed
```

This inserts the predefined assessment questions into MongoDB.

### Step 5: Configure the Python AI Evaluation Service

Navigate to the AI evaluation service directory:

```bash
cd ai-evaluator
```

Create and activate a virtual environment:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

Install the required Python dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `ai-evaluator` folder and add:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
```

Replace `your_groq_api_key` with your Groq API key.

### Step 6: Start the Application

BeyondMarks requires the Node.js application and Python AI evaluation service to run separately during local development.

**Terminal 1 – Start the Node.js backend and React frontend**

From the project root directory:

```bash
npm run dev
```

**Terminal 2 – Start the Python AI evaluation service**

From the project root directory:

```powershell
cd ai-evaluator
.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

### Step 7: Access the Application

Open the following addresses in your browser:

- **Frontend:** http://localhost:5173
- **Backend Health Check:** http://localhost:4000/api/health
- **AI Evaluation API:** http://127.0.0.1:8000
- **AI API Documentation:** http://127.0.0.1:8000/docs

The application is now ready to use locally.

**Note:** Keep `.env` files private. Never upload database credentials or API keys to GitHub.

## 6. Screenshots

### 6.1 Welcome Page

![BeyondMarks Welcome Page](screenshots/welcome-page.png)

### 6.2 Assessment Interface

![Assessment Page - Question 1](screenshots/assessment-page_1.png)

![Assessment Page - Question 2](screenshots/assessment-page_2.png)

### 6.3 Results Dashboard

![Results Dashboard - Overview](screenshots/results-dashboard_1.png)

![Results Dashboard - Concepts and Feedback](screenshots/results-dashboard_2.png)

![Results Dashboard - Detailed Evaluation](screenshots/results-dashboard_3.png)

## 7. AI Development Experience – Code0

Code0 was used as an AI-assisted development tool during selected stages of BeyondMarks development. It supported project planning, initial setup, API development, and architectural review.

### Specific Code0-Assisted Development Activities

1. **Project Planning and Architecture:** Used Code0 to discuss the project idea, explore suitable technologies, and review the initial application structure.

2. **Project Setup and Git Integration:** Used Code0 to inspect the project structure, review `.gitignore`, and assist with initial Git operations.

3. **Assessment API Development:** Used Code0 to generate the initial Assessment API code in a copyable format, as it could not execute the required shell commands directly. The code was manually integrated into the project and subsequently reviewed and improved.

4. **AI Evaluation Architecture Review:** Used Code0 to review the evaluation architecture and provide feedback on technical decisions and implementation complexity.

The suggestions and generated code were reviewed and verified through implementation, application execution, API testing, and database checks. Further details are available in `DEVELOPMENT_LOG.md`.

### Other AI Development Assistance

ChatGPT was also used for implementation guidance, code generation, debugging, API integration, architecture discussions, and testing throughout the development process.

## 8. GitHub Repository

**Repository:** https://github.com/VaradPansare30/BeyondMarks

---

*BeyondMarks is currently under development.*