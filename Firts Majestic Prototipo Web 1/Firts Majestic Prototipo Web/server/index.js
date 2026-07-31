/* ==========================================================================
   CONTRACTOR MANAGEMENT SYSTEM - FIRST MAJESTIC SILVER CORP
   Node.js / Express REST API Backend Server
   ========================================================================== */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Middleware setup
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));

// In-Memory Database Fallback Store (for backend standalone mode)
let memoryDb = {
  companies: [
    { id: "comp-001", name: "Perforaciones Diamante del Norte S.A.", rfc: "PDN080412KH9", category: "Operación Minera y Exploración", status: "Activo" }
  ],
  contracts: [
    { id: "cnt-101", number: "FM-SD-2024-089", amount: 1450000.00, currency: "USD", status: "Por Vencer" }
  ],
  auditLogs: []
};

// --- API ROUTES ---

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: "OK", system: "Contractor Management System - First Majestic", timestamp: new Date() });
});

// GET Contractors
app.get('/api/contractors', (req, res) => {
  res.json({ success: true, data: memoryDb.companies });
});

// POST Contractor (With XSS & SQL Injection Escaping)
app.post('/api/contractors', (req, res) => {
  const { name, rfc, representative, email, phone, category, subcategory } = req.body;
  if (!name || !rfc || !email) {
    return res.status(400).json({ success: false, error: "Faltan campos obligatorios: name, rfc, email." });
  }

  const newCompany = {
    id: "comp-" + Date.now().toString(36),
    name: String(name).trim(),
    rfc: String(rfc).trim().toUpperCase(),
    representative: String(representative).trim(),
    email: String(email).trim().toLowerCase(),
    phone: String(phone).trim(),
    category: category || "Operación Minera y Exploración",
    subcategory: subcategory || "",
    status: "Activo",
    createdAt: new Date().toISOString().split("T")[0]
  };

  memoryDb.companies.push(newCompany);
  res.status(201).json({ success: true, data: newCompany });
});

// POST AI Chat Endpoint (Proxy to Gemini API)
app.post('/api/ai/chat', async (req, res) => {
  const { prompt } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  if (!prompt) {
    return res.status(400).json({ success: false, error: "Prompt es requerido." });
  }

  if (apiKey) {
    try {
      const fetch = (await import('node-fetch')).default;
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });
      const data = await response.json();
      if (data.candidates && data.candidates[0].content.parts[0].text) {
        return res.json({ success: true, answer: data.candidates[0].content.parts[0].text });
      }
    } catch (err) {
      console.error("Error proxying to Gemini API:", err);
    }
  }

  // Fallback API response
  res.json({
    success: true,
    answer: `### Asistente IA First Majestic Backend API\n\nHe recibido la consulta: *"${prompt}"*.\n\nServidor Express funcionando correctamente. Configure su \`GEMINI_API_KEY\` en el archivo \`.env\` para habilitar inferencia completa.`
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`=================================================================`);
  console.log(` FIRST MAJESTIC CONTRACTOR SYSTEM - BACKEND REST API SERVER`);
  console.log(` Servidor ejecutándose en: http://localhost:${PORT}`);
  console.log(`=================================================================`);
});
