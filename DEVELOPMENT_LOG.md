# Development Log – BeyondMarks

This document records the development activities, AI-assisted tasks, technical decisions, and verification performed during the development of BeyondMarks.

---

## Activity 1: Project Ideation and Initial Structure Planning

**Date:** 17 December 2026  
**AI Tool:** Code0

### Objective

To discuss the project idea and plan a suitable technical architecture and development structure.

### Work Performed

- Shared the BeyondMarks project idea and its intended functionality with Code0.
- Discussed the problem of evaluating students' conceptual understanding rather than relying solely on exact answer matching.
- Explored the proposed technologies and overall development approach.
- Discussed and reviewed the initial frontend and backend project structure.

### Outcome

Established the initial architectural direction for BeyondMarks, with separate frontend and backend components and a planned AI/NLP-based evaluation layer.

---

## Activity 2: Initial Project Setup and GitHub Repository Creation

**Date:** 18 December 2026  
**AI Tool:** Code0 (for selected setup assistance)

### Objective

To establish the initial project workspace, prepare the source files, and publish the project repository on GitHub.

### Work Performed

- Created the initial React + Vite frontend and Node.js + Express backend.
- Implemented a basic backend health-check API.
- Connected the frontend and backend using Axios and verified their communication.
- Used Code0 to inspect the existing project structure and review the `.gitignore` configuration.
- Used Code0 assistance to stage the initial project files using Git.
- Initialized the Git repository, created the initial commit, and connected it to GitHub.
- Published the initial project structure to a public GitHub repository.

### Outcome

Successfully established the initial BeyondMarks codebase and published it to GitHub.

**GitHub Repository:** https://github.com/VaradPansare30/BeyondMarks

### Verification

- Frontend successfully loaded using the Vite development server.
- Backend health-check endpoint returned a successful response.
- Frontend displayed the backend connection status as Connected.
- Initial project commit was successfully pushed to GitHub.

---

## Activity 3: Question Bank Development and Database Integration

**Date:** 18 December 2026  
**AI Tool:** ChatGPT (for selected development guidance)

### Objective

To develop the initial question bank and integrate MongoDB for storing and managing assessment questions.

### Work Performed

- Created a question bank containing 21 Science questions with varying difficulty levels.
- Structured each question with multiple-choice options, correct answers, reference explanations, key concepts, and common misconceptions.
- Designed a Mongoose schema to define the structure of assessment questions.
- Configured MongoDB Atlas and established a connection between the backend and the database.
- Implemented a database seeding script to insert questions from the local question bank into MongoDB.
- Configured root-level npm scripts to run the frontend and backend simultaneously and execute the database seeding process.

### Outcome

Successfully integrated the backend with MongoDB Atlas and populated the BeyondMarks database with 21 assessment questions.

### Verification

- MongoDB connection was established successfully.
- Database seeding script executed successfully.
- Terminal confirmed successful insertion of all 21 question documents.
- Frontend and backend continued to run together through the root-level development command.

---

## Activity 4: Assessment API Development and Testing

**Date:** 18 December 2026

**AI Tools Used:** Code0 and ChatGPT

### Work Completed

- Developed the Assessment API using Node.js and Express.
- Implemented random selection of 3 questions from MongoDB.
- Added configurable question count with a default value of 3.
- Ensured that correct answers, reference explanations, key concepts, and misconceptions are not exposed to the frontend.
- Implemented response handling for successful retrieval, empty question collections, and database errors.
- Registered the assessment routes in the main server file.
- Added `Cache-Control: no-store` to prevent caching of assessment responses.

### AI-Assisted Development

- Used Code0 to generate the initial API implementation.
- Used ChatGPT to review the generated code and identify issues.
- Improved question-count validation, imports, response handling, route registration, and data protection based on the review.

### Testing and Verification

- Tested `GET /api/assessment/questions` through a web browser.
- Successfully retrieved 3 randomly selected questions from MongoDB.
- Verified that only public question fields were returned and evaluation-related fields remained hidden.

### Result

Assessment API successfully implemented and tested. Ready to proceed with frontend assessment interface development.

---

## Activity 5: Assessment Session Management, Answer Persistence and Exit Functionality

**Date:** 19 December 2026  
**AI Tool:** ChatGPT

### Objective

To implement assessment session management, enable saving and restoring students' answers, and provide a controlled way to exit an ongoing assessment.

### Work Performed

- Created a Submission model to store assessment sessions and student responses.
- Implemented APIs for creating, retrieving, and saving assessment sessions.
- Added unique session token generation and one-hour session expiry.
- Ensured that saved answers and the original question order are preserved during session retrieval.
- Implemented an API to delete an active assessment session when a student chooses to exit.
- Added an Exit Test option with a confirmation prompt in the assessment interface.
- Integrated frontend and backend exit functionality to delete the active session and clear the corresponding local storage data.
- Ensured completed assessment sessions are not affected by the exit functionality.

### Testing and Verification

- Successfully created assessment sessions with 3 randomized questions.
- Verified that selected options and written explanations were saved correctly.
- Retrieved existing sessions and confirmed that questions and answers were restored in their original order.
- Tested the Exit Test confirmation prompt and verified that cancelling preserves the ongoing assessment.
- Tested the exit API and its integration with the frontend.
- Verified that the Exit Test option is not displayed after assessment submission.

### Result

Successfully implemented and tested assessment session management, answer persistence, and controlled assessment exit functionality across the frontend and backend.

---

## Activity 6: AI-Based Conceptual Evaluation and Results Dashboard Integration

**Date:** 19 December 2026  
**AI Tools Used:** ChatGPT and Code0

### Objective

To integrate AI-based evaluation of student explanations and develop a results dashboard displaying assessment performance and conceptual understanding.

### Work Performed

- Developed a separate AI evaluation service using Python and FastAPI.
- Implemented lexical and semantic similarity analysis using TF-IDF and Sentence Transformers.
- Integrated the Groq API for contextual evaluation of student explanations.
- Developed a weighted scoring engine to evaluate conceptual understanding.
- Integrated the AI evaluation service with the Node.js backend using Axios.
- Stored evaluation results in MongoDB.
- Developed a results dashboard displaying scores, concepts understood, missing concepts, misconceptions, and AI-generated feedback.

### AI-Assisted Development

- **ChatGPT:** Used for implementation guidance, code generation, debugging, API integration, and testing.
- **Code0:** Used to review the evaluation architecture and provide feedback on technical decisions and implementation complexity.

### Testing and Verification

- Tested lexical and semantic similarity calculations.
- Verified Groq-based evaluation and structured responses.
- Tested the FastAPI evaluation endpoint and Node.js integration.
- Successfully submitted assessments and generated AI evaluation results.
- Verified that evaluation results were stored in MongoDB and displayed in the frontend.

### Outcome

Successfully integrated the AI-powered conceptual evaluation system and results dashboard into BeyondMarks.

---

## Summary of Code0-Assisted Development Activities

The following activities involved the use of Code0 during BeyondMarks development:

1. **Project Planning and Architecture:** Used Code0 to discuss the project idea, explore suitable technologies, and review the initial application structure.

2. **Project Setup and Git Integration:** Used Code0 to inspect the project structure, review `.gitignore`, and assist with initial Git operations.

3. **Assessment API Development:** Used Code0 to generate the initial Assessment API code in a copyable format, as it could not execute the required shell commands directly. Manually integrated the code into the project and used ChatGPT to review, debug, and improve the implementation, followed by API testing and verification.

4. **AI Evaluation Architecture Review:** Used Code0 to review the evaluation architecture and provide feedback on technical decisions and implementation complexity.

The suggestions and generated code were reviewed and verified through implementation, application execution, API testing, and database checks. Technical decisions and final implementation were independently evaluated during development.