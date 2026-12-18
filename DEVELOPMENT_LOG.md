# Development Log – BeyondMarks

This document records the development activities, AI-assisted tasks, technical decisions, and verification performed during the development of BeyondMarks.

## Activity 1: Project Ideation and Initial Structure Planning

**Date:** 18 December 2026  
**AI Tool:** CodeZero

### Objective
To discuss the project idea and plan a suitable technical architecture and development structure.

### Work Performed
- Shared the BeyondMarks project idea and its intended functionality with CodeZero.
- Discussed the problem of evaluating students' conceptual understanding rather than relying solely on exact answer matching.
- Explored the proposed technologies and overall development approach.
- Discussed and reviewed the initial frontend and backend project structure.

### Outcome
Established the initial architectural direction for BeyondMarks, with separate frontend and backend components and a planned AI/NLP-based evaluation layer.

---

## Activity 2: Initial Project Setup and GitHub Repository Creation

**Date:** 18 December 2026  
**AI Tool:** CodeZero (for selected setup assistance)

### Objective
To establish the initial project workspace, prepare the source files, and publish the project repository on GitHub.

### Work Performed
- Created the initial React + Vite frontend and Node.js + Express backend.
- Implemented a basic backend health-check API.
- Connected the frontend and backend using Axios and verified their communication.
- Used CodeZero to inspect the existing project structure and review the `.gitignore` configuration.
- Used CodeZero assistance to stage the initial project files using Git.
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

*Further development activities and CodeZero-assisted tasks will be documented as the project progresses.*