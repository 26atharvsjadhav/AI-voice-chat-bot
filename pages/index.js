import { useEffect, useRef, useState } from 'react';


export default function Home() {
const [listening, setListening] = useState(false);
const [transcript, setTranscript] = useState('');
const [history, setHistory] = useState([]);
const recognitionRef = useRef(null);
const [loadingResponse, setLoadingResponse] = useState(false);


useEffect(() => {
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
console.warn('Web Speech API not supported in this browser. Use Chrome or Edge.');
return;
}
const recog = new SpeechRecognition();
recog.lang = 'en-US';
recog.interimResults = false;
recog.maxAlternatives = 1;


recog.onresult = (event) => {
const text = event.results[0][0].transcript;
setTranscript(text);
pushUserAndGetReply(text);
};
recog.onend = () => setListening(false);
recognitionRef.current = recog;
}, []);


function startListening() {
if (!recognitionRef.current) return alert('SpeechRecognition not supported in your browser.');
setTranscript('');
setListening(true);
recognitionRef.current.start();
}


function stopListening() {
if (!recognitionRef.current) return;
recognitionRef.current.stop();
setListening(false);
}


async function pushUserAndGetReply(text) {
const userMsg = { role: 'user', content: text };
setHistory((h) => [...h, { from: 'user', text }]);
setLoadingResponse(true);
try {
const res = await fetch('/api/chat', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ messages: [userMsg] })
});
const data = await res.json();
if (!res.ok) throw new Error(data.error || 'Chat failed');
const reply = data.reply;
setHistory((h) => [...h, { from: 'bot', text: reply }]);
speak(reply);
} catch (e) {
console.error(e);
setHistory((h) => [...h, { from: 'bot', text: 'Sorry — I failed to get a reply.' }]);
} finally {
setLoadingResponse(false);
}
}


function speak(text) {
if (!window.speechSynthesis) return;
const utter = new SpeechSynthesisUtterance(text);
const voices = window.speechSynthesis.getVoices();
if (voices && voices.length) utter.voice = voices.find(v => v.lang.startsWith('en')) || voices[0];
utter.rate = 1;
window.speechSynthesis.cancel();
window.speechSynthesis.speak(utter);
}


const [typingValue, setTypingValue] = useState('');
async function sendTyped() {
if (!typingValue.trim()) return;
await pushUserAndGetReply(typingValue.trim());
setTypingValue('');
}
return (
<main style={{ fontFamily: 'Inter, system-ui, Arial', padding: 24, maxWidth: 900, margin: '0 auto' }}>
<h1>100x — Voice Bot (Gemini API Demo)</h1>
<p>Click the mic, speak one of the example questions, and the bot will reply in voice.</p>


<div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
<button onClick={startListening} disabled={listening} aria-pressed={listening}>
🎤 Start (speak now)
</button>
<button onClick={stopListening} disabled={!listening}>⏹ Stop</button>
<button onClick={() => {
setHistory([]); setTranscript(''); window.speechSynthesis.cancel();
}}>Clear</button>
<div style={{ marginLeft: 'auto' }}>{listening ? <em>Listening…</em> : <em>Idle</em>}</div>
</div>


<div style={{ marginBottom: 12 }}>
<strong>Last transcript:</strong>
<div style={{ padding: 8, background: '#fafafa', borderRadius: 8, minHeight: 40 }}>{transcript || <em>—</em>}</div>
</div>


<div style={{ marginBottom: 12 }}>
<input value={typingValue} onChange={(e) => setTypingValue(e.target.value)} placeholder="Or type a question" style={{ width: '70%', padding: 8 }} />
<button onClick={sendTyped} style={{ marginLeft: 8 }}>Send</button>
</div>


<div style={{ borderTop: '1px solid #eee', paddingTop: 12 }}>
<h3>Conversation</h3>
<div>
{history.map((h, i) => (
<div key={i} style={{ marginBottom: 8 }}>
<div style={{ fontSize: 12, color: '#666' }}>{h.from}</div>
<div style={{ background: h.from === 'user' ? '#e6f7ff' : '#f4f4f5', padding: 10, borderRadius: 8 }}>{h.text}</div>
</div>
))}
</div>
</div>


<div style={{ marginTop: 18 }}>{loadingResponse ? <em>Waiting for reply…</em> : null}</div>


<footer style={{ marginTop: 40, fontSize: 13, color: '#666' }}>
Example prompts: "What should we know about your life story?", "What is your #1 superpower?", "How do you push your limits?"
</footer>
</main>
);
}