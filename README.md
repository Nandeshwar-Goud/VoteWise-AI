# VoteWise AI 🗳️🤖
### *Empowering the Future of Indian Democracy through Agentic AI*

**VoteWise AI** is a cutting-edge civic-tech platform designed to simplify the Indian electoral process. By leveraging high-performance AI models and a modern design system, it transforms complex voter information into an interactive, multilingual, and frictionless experience.


## 📍 Chosen Vertical: Civic Tech & Electoral Education
In a democracy as vast as India's, information asymmetry is a significant barrier to voter participation. **VoteWise AI** targets the **Civic Tech** vertical, focusing on **Electoral Education** and **Voter Readiness**. We aim to bridge the gap between complex constitutional procedures and the common voter through accessible, real-time AI guidance.

---

## 🧠 Approach & Logic
Our approach is centered on **"Agentic Civic Intelligence."** Instead of a static FAQ, we've built a system that actively analyzes a user's unique situation.

1.  **Context-Aware Logic**: The platform uses a "Question-to-Dashboard" flow. User responses are not just stored; they are transformed into a **Readiness Score** using a weighted algorithm.
2.  **Hybrid AI Architecture**: We utilize a **Dual-Model Strategy**. **NVIDIA NIM (Llama 3.1)** handles primary interactions for its sub-second speed, while **Google Gemini 1.5 Flash** acts as an intelligent fallback, ensuring the system never fails under load.
3.  **Multilingual Grounding**: By combining **Google Translate's** infrastructure with our "Stealth CSS," we provide a native-feeling experience for India's 22+ official languages without the intrusive UI of standard translation widgets.

---

## 🛠️ How the Solution Works
The **VoteWise** experience is divided into three distinct phases:

### 1. The Onboarding (Readiness Analysis)
The user answers 5 critical questions regarding age, registration, and documentation. This data is piped to our `scoringService` to generate a personalized readiness profile.

### 2. The Personalized Dashboard
The user receives a **Voter Readiness Score** and a prioritized checklist of "Next Steps." This makes the abstract process of "getting ready to vote" tangible and actionable.

### 3. The Grounded AI Assistant
The chat interface is **fully grounded** in the user's data. When a user asks a question, the backend automatically injects their current score and missing documents into the AI's context window, ensuring the assistant gives accurate, personalized advice rather than generic answers.

---

## 📝 Assumptions Made
- **Election Cycle**: Logic is tuned for the 2024-2026 Indian general and state election cycles.
- **Connectivity**: Assumes stable internet access for real-time AI streaming and translation services.
- **Data Privacy**: Assumes a stateless interaction model is preferred; no personal identifiable information (PII) like actual names or addresses is stored.
- **Hardware**: Optimized for modern mobile browsers (Chrome/Safari) which are the primary access points for the target demographic.

---

## 🏗️ Architecture
VoteWise AI uses a **Decoupled Bridge Architecture** to ensure speed and reliability.

```mermaid
graph LR
    User((Voter)) -->|Interaction| Frontend[Vanilla JS SPA]
    Frontend -->|SSE Stream| Backend[Node.js Express Server]
    Backend -->|NIM Protocol| NVIDIA[NVIDIA NIM / Llama 3.1]
    Backend -->|Backup| Gemini[Google Gemini 1.5]
    Backend -->|Translation| GTrans[Google Translate API]
    Frontend -->|Styling| CSS[Glassmorphism Design System]
```

---

## 🛡️ Security Layers
1. **API Key Obfuscation**: All keys are stored in server-side `api.env` and are never exposed to the client.
2. **Input Sanitization**: Client-side and server-side filtering to prevent prompt injection and XSS.
3. **Stateless Privacy**: We do not store chat logs or voter data, ensuring 100% user anonymity.
4. **CORS Policy**: Restricted access to ensure only the authorized frontend can communicate with the backend.

---

## ☁️ Google Services Integration
- **Google Gemini 1.5**: Integrated as a high-speed fallback engine for civic reasoning.
- **Google Translate (Stealth Mode)**: Custom CSS overrides hide all native Google UI, providing a "built-in" feel for 100+ languages.
- **Google Fonts**: Utilizing 'Inter' and 'Outfit' for a premium, readable typography experience.

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/chat` | Main AI gateway (Supports SSE Streaming). |
| `POST` | `/api/translate` | High-speed text translation service. |
| `GET` | `/api/readiness` | System health check and model availability. |

---

## 🧠 AI Features
- **Instant Response Streaming**: Uses `ReadableStream` to display AI thoughts word-by-word, eliminating "waiting anxiety."
- **Civic Specialization**: System-level instructions fine-tuned for Indian Electoral Laws and Constitution.
- **Dual-Model Logic**: Seamlessly switches between NVIDIA and Google engines for maximum uptime.
- **Maximize Mode**: A dedicated "Focused Research" view for complex electoral queries.

---

## 🧪 Testing
- **End-to-End**: Verified the full flow from Onboarding → Document Checklist → AI Chat.
- **Latency Testing**: Confirmed <1s Time-To-First-Token (TTFT) using Llama 3.1 8B.
- **UI Responsiveness**: Tested across Mobile, Tablet, and Desktop viewports.
- **Localization**: Verified "Stealth Mode" across Hindi, Telugu, Tamil, and 5+ other Indian languages.

---

## 🚀 Quick Start

1. **Clone & Install**:
   ```bash
   git clone https://github.com/Nandeshwar-Goud/VoteWise-AI.git
   npm install
   ```

2. **Keys**: 
   Add `NVIDIA_API_KEY` and `GOOGLE_API_KEY` to `api.env`.

3. **Run**:
   ```bash
   npm start
   ```

---

## 💻 Tech Stack
- **AI**: NVIDIA NIM (Llama 3.1), Google Gemini 1.5.
- **Runtime**: Node.js, Express.
- **Frontend**: ES6+ JavaScript, CSS3 (Advanced Animations), HTML5.
- **Icons**: SVG + Lucide-style iconography.

---
## 📜 License
MIT License.

**Built for the VirtualPromptWar Hackathon by Google & Hack2skill.**

#VirtualPromptWar #GoogleCloud #Hack2Skill #BuiltWithGemini
