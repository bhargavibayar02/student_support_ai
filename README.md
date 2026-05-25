# Student Support AI Chatbot 

An intelligent **Flask-based chatbot** designed to assist students with protocol analysis, attack simulations, and AI-driven explanations.  
The system integrates custom modules (`analyzer`, `attack_simulator`, `ai_engine`) with a web interface to provide interactive learning and support.

---

##  System Overview

- **Protocol Analysis**
  - Students can select a protocol (e.g., HTTP, TCP, UDP).
  - The chatbot uses `analyze_protocol()` to provide structured insights.
  - Results are displayed on a dedicated protocol page.

- **Attack Simulation**
  - `/attack` page introduces attack scenarios.
  - `/get_attack` API returns simulated attack data for a given OSI layer.
  - Helps students understand how attacks target different layers.

- **AI Chat**
  - `/ai_chat` endpoint allows students to ask questions about protocols.
  - Uses `explain()` from the AI engine to generate contextual answers.
  - Combines protocol data with student queries for intelligent responses.

- **Error Handling**
  - Custom 404 handler ensures user-friendly feedback.

---

---

##  Technology Stack

- **Backend:** Flask (Python)
- **AI Engine:** Custom `explain()` function for contextual answers
- **Simulation:** Attack data generator for OSI layers
- **Frontend:** Jinja2 templates for rendering pages
- **API:** JSON endpoints for attack data and AI chat

---

## Key Functionalities

- **Home Page (`/`)**
  - Entry point with navigation to analysis and attack modules.

- **Protocol Analysis (`/analyze`)**
  - Accepts POST requests with a protocol name.
  - Returns structured analysis results.

- **Attack Simulation (`/attack`, `/get_attack`)**
  - Displays attack scenarios.
  - Provides JSON attack data for a given layer.

- **AI Chat (`/ai_chat`)**
  - Accepts protocol + student question.
  - Returns AI-generated explanation based on protocol data.

---

##  Minimal Setup Commands

```bash
# Install dependencies
pip install flask

# Run the application
python app.py

```

