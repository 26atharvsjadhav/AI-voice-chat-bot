import fetch from 'node-fetch';


export default async function handler(req, res) {
if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST' });
const { messages } = req.body;
if (!messages || !Array.isArray(messages)) return res.status(400).json({ error: 'Invalid messages' });


const systemPrompt = `You are responding as an applicant interviewing for a role on the AI Agent Team at 100x. Answer concisely, honestly, and warmly. Be human: include short examples from your life, describe your superpower, growth areas, and how you push boundaries. Keep responses around 40-120 words unless the user asks for more.`;


const prompt = [
{ role: 'user', parts: [{ text: systemPrompt }] },
...messages.map(m => ({ role: m.role, parts: [{ text: m.content }] }))
];


const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) return res.status(500).json({ error: 'Server missing GEMINI_API_KEY' });


try {
const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro:generateContent?key=${GEMINI_API_KEY}`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ contents: prompt })
});
const data = await r.json();
if (!r.ok) {
console.error('Gemini error', data);
return res.status(500).json({ error: data });
}
const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, no reply.';
return res.status(200).json({ reply });
} catch (e) {
console.error(e);
return res.status(500).json({ error: 'Request failed' });
}
}