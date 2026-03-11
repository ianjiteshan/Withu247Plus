# WithU247+ Unified Multimodal AI Platform

## Overview
WithU247+ is a production-ready, multimodal AI health assistant. It transforms experimental systems into a unified microservice architecture, integrating medical RAG, real-time emotion detection, and intelligent risk assessment.

## Architecture
The system follows a microservice architecture:
- **Node.js Backend**: Business logic, risk engine, and escalation.
- **FastAPI AI Service**: Multimodal AI processing (RAG, Emotion, Sentiment).
- **React Frontend**: User interface for multimodal interaction.

## Setup Instructions

### Local Setup
1.  **Backend Node.js**:
    ```bash
    cd backend-node
    npm install
    npm start
    ```
2.  **AI Service FastAPI**:
    ```bash
    cd ai-service
    pip install -r requirements.txt
    python main.py
    ```
3.  **Frontend React**:
    ```bash
    cd frontend-react
    npm install
    npm start
    ```

### Docker Setup
```bash
docker-compose up --build
```

## Environment Variables
Refer to `.env.example` for the required environment variables.

## API Contract
### POST /api/assess
**Request Body**:
```json
{
  "message": "I have a persistent cough and feel very down.",
  "session_id": "user-123",
  "image": "<base64_encoded_snapshot>",
  "symptoms": ["cough", "fatigue"]
}
```

**Response**:
```json
{
  "success": true,
  "ai_response": "...",
  "risk_assessment": {
    "score": 0.65,
    "classification": "medium"
  },
  "escalation": {
    "escalationRequired": false,
    "recommendation": "..."
  }
}
```

## Risk Scoring Explanation
Risk is calculated using a weighted fusion of three normalized inputs:
**Risk = α(symptom_norm) + β(negative_emotion_prob) + γ(sentiment_norm)**
- **α (0.4)**: Symptom severity.
- **β (0.4)**: Negative emotion probability (sad, fear, angry).
- **γ (0.2)**: Negative sentiment score.

## Academic Disclaimer
This system is for educational and experimental purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment.

## License
MIT
