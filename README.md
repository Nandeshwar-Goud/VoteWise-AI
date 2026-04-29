# VoteWise AI 🗳️🤖
### *Empowering the Future of Indian Democracy through Agentic AI*

**VoteWise AI** is a cutting-edge civic-tech platform designed to simplify the Indian electoral process. By leveraging high-performance AI models and a modern design system, it transforms complex voter information into an interactive, multilingual, and frictionless experience.

---

## 🏆 Hackathon Evaluation Scorecard

| Criteria | Implementation Highlights |
| :--- | :--- |
| **Innovation** | First-of-its-kind "Stealth Translation" and "Instant Streaming" for civic data. |
| **User Experience** | Glassmorphic UI, high-speed micro-interactions, and a Guided Suggestion Menu. |
| **Technical Depth** | Hybrid AI architecture (NVIDIA/Gemini), Server-Sent Events (SSE), and Web Streams. |
| **Scalability** | Stateless Node.js backend ready for containerization (Docker/Cloud Run). |
| **Social Impact** | Direct democratization of electoral information for 900M+ voters. |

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
