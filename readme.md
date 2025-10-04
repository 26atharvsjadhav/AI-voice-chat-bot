# 100x Voicebot — Gemini AI Powered
## Installation / Local Setup


1. Clone the repo:
```bash
git clone https://github.com/26atharvsjadhav/AI-voice-chat-bot.git
cd 100x-voicebot-gemini
```


2. Install dependencies:
```bash
npm install
```


3. Add your Gemini API key:
- Create a `.env.local` file in the root:
```
GEMINI_API_KEY=your_real_gemini_api_key_here
```


4. Run the development server:
```bash
npm run dev
```
- Open [http://localhost:3000](http://localhost:3000) in your browser.


---

---


## Usage
- Click 🎤 to speak your question. Example prompts:
- "What should we know about your life story?"
- "What is your #1 superpower?"
- "How do you push your limits?"
- Or type your question in the input box and hit **Send**.
- Bot replies in text and voice.


---


## Project Structure
```
100x-voicebot-gemini/
│
├── package.json
├── README.md
├── .env.local
├── pages/
│ ├── index.js # main UI
│ └── api/
│ └── chat.js # Gemini API proxy

```


---


## Notes
- Use a valid Gemini model (e.g., `gemini-2.0-flash`) in `pages/api/chat.js`.
- Browser compatibility: Chrome / Edge recommended for speech recognition.
- No API keys are required from end-users; all keys are server-side.


---

