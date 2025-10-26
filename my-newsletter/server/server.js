import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

app.post("/subscribe", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  try {
    // Send welcome email
    const data = await resend.emails.send({
      from: "Your Newsletter <onboarding@resend.dev>", // Use your verified sender
      to: email,
      subject: "🎉 Welcome to Our Newsletter!",
      html: `<h2>Thanks for subscribing!</h2><p>We'll keep you updated.</p>`,
    });

    console.log("Email sent:", data);
    res.status(200).json({ message: "Subscribed successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to send email" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
