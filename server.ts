import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/send-otp", async (req, res) => {
    const { phoneNumber, countryCode } = req.body;
    
    if (!phoneNumber || !countryCode) {
      return res.status(400).json({ error: "Phone number and country code are required" });
    }

    const fullNumber = `${countryCode}${phoneNumber}`;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    console.log(`[SMS SERVICE] Sending OTP ${otp} to ${fullNumber}`);
    
    // In a real application, you would use an SMS provider like Twilio here:
    /*
    const client = new Twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);
    await client.messages.create({
      body: `Your QueueLess verification code is: ${otp}`,
      to: fullNumber,
      from: process.env.TWILIO_PHONE_NUMBER
    });
    */

    // Since this is a demo environment, we'll return success and log the OTP.
    // In a production app, you would ONLY return success, not the OTP itself.
    res.json({ 
      success: true, 
      message: "OTP sent successfully",
      // For demo purposes only, we'll return the OTP so the user can see it in the console/network tab
      debugOtp: otp 
    });
  });

  app.post("/api/verify-otp", async (req, res) => {
    const { otp } = req.body;
    // In a real app, you'd check against a database or cache (Redis)
    if (otp) {
      res.json({ success: true });
    } else {
      res.status(400).json({ success: false, error: "Invalid OTP" });
    }
  });

  // Vite middleware for development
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

startServer().catch((err) => {
  console.error("Error starting server:", err);
});
