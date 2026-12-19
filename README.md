# BeyondMarks

### AI-Powered Educational Assessment Platform

BeyondMarks is an AI-powered educational assessment platform designed to evaluate students' conceptual understanding rather than relying solely on exact answer matching.

The platform aims to analyze students' answers and explanations to identify their understanding of concepts, recognize misconceptions, and provide meaningful feedback.

## 1. Project Objectives

- Evaluate conceptual understanding beyond predefined answers.
- Analyze student explanations using Natural Language Processing (NLP).
- Identify correctly understood and missing concepts.
- Detect common misconceptions.
- Provide constructive, AI-generated feedback.

## 2. Features

### Implemented

- Randomized multiple-choice assessments.
- Student-submitted explanations for answers.
- Assessment session creation and retrieval.
- Saving answers and restoring assessment progress.
- Backend APIs for managing assessment sessions.
- MongoDB integration for storing questions and assessment data.

### Planned

- Semantic similarity and conceptual analysis.
- AI-assisted evaluation using contextual understanding.
- Partial credit based on conceptual accuracy.
- Personalized feedback highlighting strengths and knowledge gaps.
- Detection of common misconceptions.

## 3. Technologies Used

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Natural Language Processing | TF-IDF, Sentence Embeddings (Planned) |
| AI Integration | Groq API (Planned) |
| API Communication | Axios |
| Version Control | Git, GitHub |

## 4. Application Architecture

BeyondMarks follows a client-server architecture consisting of the following components:

- **Frontend:** Handles the user interface, assessments, and submission of answers.
- **Backend:** Manages API requests, assessment logic, session management, and evaluation.
- **Database:** Stores questions, reference answers, and assessment-related information.
- **AI/NLP Layer:** Planned component responsible for analyzing student explanations and assisting in evaluating conceptual understanding.

## 5. Setup and Installation

### Prerequisites

Make sure the following are installed on your system:

- Node.js and npm
- Git
- MongoDB Atlas account

### Step 1: Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/VaradPansare30/BeyondMarks.git
cd BeyondMarks
```

### Step 2: Install Dependencies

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
5. Create a database named `BeyondMarks`.

Inside the `backend` folder, create a file named `.env`.

Add the following:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
ASSESSMENT_QUESTION_COUNT=3
```

Replace `your_mongodb_connection_string` with your MongoDB Atlas connection string.

Make sure the connection string uses the `BeyondMarks` database.

### Step 4: Seed the Database

From the project root directory, execute:

```bash
npm run seed
```

This will insert the predefined assessment questions into MongoDB.

### Step 5: Start the Application

From the project root directory, run:

```bash
npm run dev
```

This starts both the frontend and backend development servers.

### Step 6: Access the Application

Open the following addresses in your browser:

- **Frontend:** http://localhost:5173
- **Backend Health Check:** http://localhost:4000/api/health

The application is now running locally.

**Note:** Keep your `.env` file private. Do not upload database credentials or API keys to GitHub.

## 6. Screenshots and Demonstration

Screenshots and demonstration links will be added after the main application functionality is implemented.

## 7. AI Development Experience – CodeZero

CodeZero is being used as an AI-assisted development tool during selected stages of the project.

It assists with project planning, selected development tasks, and reviewing implementation decisions.

The tasks performed with AI assistance and their respective contributions are documented in the project's `DEVELOPMENT_LOG.md` file.

## 8. GitHub Repository

**Repository:** https://github.com/VaradPansare30/BeyondMarks

---

*BeyondMarks is currently under development.*