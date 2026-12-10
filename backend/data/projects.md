# Projects

## Project: Full-Stack LeetCode Contest Platform
- Description: A mock coding contest platform serving 20+ active users with custom contest creation and personalized performance analytics.
- Key features:
  - Implemented JWT authentication with access/refresh token rotation, HTTP-only cookies, protected APIs, and rate limiting against brute-force attacks.
  - Integrated LeetCode GraphQL APIs for user data retrieval and automated submission verification.
  - Automated ingestion of 4,000+ LeetCode problems using scheduled cron jobs and 500-record MongoDB batch upserts.
  - Built MongoDB aggregation pipelines for contest scoring, weak-area detection, and personalized performance analytics.
- Tech stack: React, Node.js, Express.js, MongoDB, GraphQL
- Links: GitHub <your-github-url> | Live <your-vercel-url>

## Project: AI-Powered Document Intelligence & PDF Chatbot
- Description: A Retrieval-Augmented Generation (RAG) application supporting contextual question-answering over PDF and TXT documents.
- Key features:
  - Implemented document ingestion and chunking using 500-character chunks with 50-character overlap.
  - Generated 384-dimensional embeddings using BAAI/bge-small-en-v1.5 and stored vectors in Qdrant Cloud for cosine-similarity retrieval.
  - Integrated Google Gemini for context-grounded responses with document and page-level citations.
  - Developed 4 FastAPI REST endpoints for document upload, indexing, conversational queries, and health checks, containerized with Docker Compose.
- Tech stack: Python, FastAPI, REST APIs, Qdrant Cloud, Google Gemini, Docker Compose
- Links: GitHub <your-github-url>

## Project: Placement Tracker
- Description: A full-stack placement tracker for managing job applications, assessment deadlines, and multi-stage interview progress.
- Key features:
  - Implemented dual JWT authentication with HttpOnly refresh tokens, protected routes, and client-side session management.
  - Integrated AWS S3 presigned URLs for direct browser-to-cloud resume and document uploads, reducing backend file-handling overhead.
- Tech stack: React.js, Express.js, MongoDB, JWT, AWS S3
- Links: GitHub <your-github-url> | Live <your-vercel-url>