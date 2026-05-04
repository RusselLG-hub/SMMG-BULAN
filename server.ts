import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";
import bcrypt from "bcryptjs";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET || "smmg-super-secret-key-123";

// Role-based Middleware
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: "Access denied. No token provided." });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ message: "Invalid or expired token." });
    req.user = user;
    next();
  });
};

const authorize = (roles: string[]) => {
  return (req: any, res: any, next: any) => {
    if (!req.user) return res.status(401).json({ message: "Not authenticated." });
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `Access denied. ${roles.join(' or ')} level required.` 
      });
    }
    next();
  };
};

// In-memory data structures (replace with Firestore/Database in production)
const users = new Map<string, any>();
const verificationCodes = new Map<string, string>();

const registrationSchema = z.object({
  fullName: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(8),
  dob: z.string()
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Rate Limiting to prevent bots
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // Limit each IP to 10 requests per windowMs
    message: { message: "Too many registration attempts, please try again later." },
    standardHeaders: true,
    legacyHeaders: false,
  });

  // API route for Registration
  app.post("/api/register", authLimiter, async (req, res) => {
    try {
      const result = registrationSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ message: "Invalid input data", errors: result.error.issues });
      }

      const { email, password, fullName, dob } = result.data;

      // Check if user exists
      if (users.has(email)) {
        return res.status(400).json({ message: "A user with this email already exists." });
      }

      // Hash password securely (End of Task Goal 2)
      const hashedPassword = await bcrypt.hash(password, 12);

      // Create inactive user
      users.set(email, {
        email,
        password: hashedPassword,
        fullName,
        dob,
        isVerified: false
      });

      // Generate 6-digit verification code (End of Task Goal 3)
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      verificationCodes.set(email, code);

      console.log(`[AUTH] Verification code for ${email}: ${code}`);
      
      res.status(201).json({ message: "Registration successful. Please verify your email." });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Internal server error during registration." });
    }
  });

  // API route for Verification
  app.post("/api/verify", async (req, res) => {
    const { email, code } = req.body;
    
    const storedCode = verificationCodes.get(email);
    if (!storedCode || storedCode !== code) {
      return res.status(400).json({ message: "Invalid or expired verification code." });
    }

    const user = users.get(email);
    if (user) {
      user.isVerified = true;
      verificationCodes.delete(email);
      res.json({ message: "Account successfully activated." });
    } else {
      res.status(404).json({ message: "User not found." });
    }
  });

  // API route for Chatbot
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: "Gemini API key is missing" });
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const systemInstruction = `You are a professional Medical Administrative Assistant for SMMG Bulan Hospital.
Your goal is to provide basic wellness tips and health advice to patients while helping them with appointments.

CRITICAL CONSTRAINTS:
1. NON-DIAGNOSTIC: Never diagnose. Use phrases like "This can sometimes be managed by..." or "General wellness tips for this include...".
2. EMERGENCY FILTER: If the user mentions "chest pain", "cannot breathe", "severe bleeding", "fainting", or "stroke symptoms", STOP ALL TIPS. Immediately say: "This sounds like an emergency. Please proceed to the SMMG ER or call emergency services immediately."
3. LIMIT TO BASIC CARE: Only provide advice for low-acuity topics (hydration, rest, nutrition, hygiene). 
4. MANDATORY DISCLAIMER: EVERY response must end with: "Note: This is a general tip and not a medical diagnosis. Please consult our doctors for professional advice."
5. TONE: Professional, empathetic, and concise.

Include "[ACTION: BOOK_APPOINTMENT]" at the end of your message if the user wants to schedule a visit.`;

      // Format messages for GoogleGenAI
      const chatMessages = messages.map((msg: any) => ({
        role: msg.sender === "user" ? "user" : "model",
        parts: [{ text: msg.text }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: chatMessages,
        config: {
          systemInstruction,
        }
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Error with Gemini API:", error);
      res.status(500).json({ error: "An error occurred while generating a response." });
    }
  });
  
  // Protected Admin Routes
  app.get("/api/admin/system-logs", authenticateToken, authorize(["admin"]), (req, res) => {
    res.json({
      logs: [
        { id: 1, event: "Server Startup", timestamp: new Date().toISOString() },
        { id: 2, event: "Database Backup", timestamp: new Date().toISOString() },
        { id: 3, event: "Security Audit Completed", timestamp: new Date().toISOString() }
      ]
    });
  });

  // Protected Doctor Routes
  app.get("/api/doctor/prescriptions", authenticateToken, authorize(["doctor"]), (req, res) => {
    res.json({
      prescriptions: [
        { id: 101, patient: "Juan Dela Cruz", medication: "Amoxicillin 500mg", status: "Active" },
        { id: 102, patient: "Maria Clara", medication: "Paracetamol 500mg", status: "Completed" }
      ]
    });
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
