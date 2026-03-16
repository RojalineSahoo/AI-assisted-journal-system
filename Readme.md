# AI-Assisted Journal System

## Overview

This project is a full-stack AI-assisted journaling system where users write journal entries after immersive nature sessions such as forest, ocean, or mountain environments.

The system stores journal entries, analyzes emotions using an AI model, and provides insights into the user's mental state over time.

---

## Features

### Journal Entry API

Users can create and retrieve journal entries.

### Emotion Analysis

Journal text is analyzed using a transformer-based AI model to detect emotional sentiment and keywords.

### Insights

The system aggregates journal data to provide insights such as:

* Total journal entries
* Most common emotion
* Most used ambience
* Recent keywords

### Frontend Interface

A simple React interface allows users to:

* Write journal entries
* Analyze entries
* View previous entries
* View insights

---

## Tech Stack

### Backend

* Node.js
* Express.js

### Frontend

* React (Create React App)

### Database

* MongoDB

### AI / LLM

* Local HuggingFace Transformer model via `@xenova/transformers`

---

## Installation

### 1. Clone the repository

```
git clone <repository-url>
cd ai-journal-system
```

---

### 2. Setup Backend

```
cd backend
npm install
npm start
```

Backend runs at:

```
http://localhost:5000
```

---

### 3. Setup Frontend

Open a new terminal.

```
cd frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:3000
```

---

## API Endpoints

### Create Journal Entry

POST

```
/api/journal
```

Example body:

```
{
"userId":"123",
"ambience":"forest",
"text":"I felt calm after listening to the rain."
}
```

---

### Get Journal Entries

GET

```
/api/journal/:userId
```

---

### Analyze Journal Entry

POST

```
/api/journal/analyze
```

---

### Get Insights

GET

```
/api/journal/insights/:userId
```

---

### Delete Entry

DELETE

```
/api/journal/:id
```

---

## Project Structure

```
ai-journal-system
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── services
│   └── server.js
│
├── frontend
│   └── src
│       └── App.jsx
│
├── README.md
└── ARCHITECTURE.md
```

---

## Future Improvements

* User authentication
* Visualization dashboards
* Emotion trend graphs
* Real-time AI analysis
* Mobile support
