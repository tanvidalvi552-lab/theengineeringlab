import express from "express";
import path from "path";
import dotenv from "dotenv";
import dns from "dns";
import net from "net";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

// Helper function to verify email syntax, domain spelling, DNS validity, and SMTP mailbox existence
async function verifyMailboxExists(email: string): Promise<{ isValid: boolean; error?: string }> {
  // 1. Basic Syntax Check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: "The email address format is invalid. Please check for syntax errors." };
  }

  // Extract domain and user parts
  const parts = email.split("@");
  const username = parts[0];
  const domain = parts[parts.length - 1]?.toLowerCase();
  if (!domain) {
    return { isValid: false, error: "The email address is missing a domain." };
  }

  // 2. Intelligent spelling helper for common mistakes
  const commonTypos: { [key: string]: string } = {
    "gamil.com": "gmail.com",
    "gmal.com": "gmail.com",
    "gamil.co": "gmail.com",
    "gmail.co": "gmail.com",
    "yaho.com": "yahoo.com",
    "hotmial.com": "hotmail.com",
    "outlok.com": "outlook.com",
  };

  if (commonTypos[domain]) {
    return {
      isValid: false,
      error: `No such email domain '@${domain}'. Did you mean '@${commonTypos[domain]}'?`
    };
  }

  // 3. DNS check to resolve Mail Exchanger (MX) records
  let mxRecords: dns.MxRecord[] = [];
  try {
    mxRecords = await dns.promises.resolveMx(domain);
  } catch (error: any) {
    // If resolving MX records fails, check if the domain has any A records (IPv4) as fallback
    try {
      const aRecords = await dns.promises.resolve4(domain);
      if (!aRecords || aRecords.length === 0) {
        return {
          isValid: false,
          error: `The email domain '@${domain}' does not exist. Please check for spelling mistakes.`
        };
      }
    } catch (aError: any) {
      return {
        isValid: false,
        error: `The email domain '@${domain}' does not appear to exist or have any active mail servers configured. Please check for spelling mistakes.`
      };
    }
  }

  // If no MX records are found but domain has A records, fallback to valid to avoid blocking legitimate mail flows
  if (mxRecords.length === 0) {
    return { isValid: true };
  }

  // Sort MX records by priority (lower priority number means higher priority)
  mxRecords.sort((a, b) => a.priority - b.priority);
  const primaryMxServer = mxRecords[0].exchange;

  // 4. Live SMTP Mailbox Probe (Best-Effort Checking via SMTP protocol on Port 25)
  return new Promise((resolve) => {
    // Create connection to the target mail server on port 25
    const socket = net.createConnection(25, primaryMxServer);
    
    // Set connection timeout (e.g., 3.5 seconds) to ensure the user interface stays highly responsive
    socket.setTimeout(3500);

    let step = 0;
    
    const cleanupAndResolve = (result: { isValid: boolean; error?: string }) => {
      try {
        if (!socket.destroyed) {
          socket.write("QUIT\r\n");
          socket.end();
        }
      } catch (e) {
        // Suppress quit write failures
      }
      resolve(result);
    };

    socket.on("connect", () => {
      // Socket connected, wait for server greeting banner (220)
    });

    socket.on("data", (data) => {
      const response = data.toString();
      const code = parseInt(response.substring(0, 3));

      if (step === 0) {
        // Step 0: Expecting greeting from SMTP server (Code 220)
        if (code === 220) {
          socket.write("HELO engineeringlab.com\r\n");
          step = 1;
        } else {
          // If banner is non-standard, proceed as valid fallback
          cleanupAndResolve({ isValid: true });
        }
      } else if (step === 1) {
        // Step 1: Expecting success response to HELO (Code 250)
        if (code === 250) {
          socket.write("MAIL FROM:<verify@engineeringlab.com>\r\n");
          step = 2;
        } else {
          cleanupAndResolve({ isValid: true });
        }
      } else if (step === 2) {
        // Step 2: Expecting success response to MAIL FROM (Code 250)
        if (code === 250) {
          socket.write(`RCPT TO:<${email}>\r\n`);
          step = 3;
        } else {
          cleanupAndResolve({ isValid: true });
        }
      } else if (step === 3) {
        // Step 3: Expecting mailbox validation response to RCPT TO
        // Code 250/251/252 = Mailbox exists and accepts messages
        if (code === 250 || code === 251 || code === 252) {
          cleanupAndResolve({ isValid: true });
        } 
        // Code 550/551/552/553/554 = Mailbox does not exist (User unknown, Recipient rejected, Mailbox unavailable)
        else if (code === 550 || code === 551 || code === 552 || code === 553 || code === 554) {
          cleanupAndResolve({
            isValid: false,
            error: `The email address '${email}' does not exist. Please enter a valid, active email mailbox.`
          });
        } else {
          // Other responses (like greylisting 450/451/452 or anti-spam block) fallback to valid to prevent false negatives
          cleanupAndResolve({ isValid: true });
        }
      }
    });

    socket.on("error", (err) => {
      // In many cloud environments (such as standard sandboxed containers), outbound TCP port 25 is blocked
      // by cloud providers to prevent outgoing spam. If connection fails or is blocked, we gracefully
      // fallback to true (DNS domain validity) so genuine users are never locked out of submitting.
      console.log(`[SMTP Mailbox Probe] SMTP connection to ${primaryMxServer} failed: ${err.message}. Falling back to domain-level validation.`);
      cleanupAndResolve({ isValid: true });
    });

    socket.on("timeout", () => {
      console.log(`[SMTP Mailbox Probe] SMTP connection to ${primaryMxServer} timed out. Falling back to domain-level validation.`);
      cleanupAndResolve({ isValid: true });
    });
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parser middleware for handling contact form submission payloads
  app.use(express.json());

  // API contact endpoint to process submissions and send email
  app.post("/api/contact", async (req, res) => {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false, 
        error: "Missing required parameters: name, email, and message are required." 
      });
    }

    // Verify if the email address exists (syntax + domain check + live SMTP mailbox probe)
    const emailVerification = await verifyMailboxExists(email);
    if (!emailVerification.isValid) {
      return res.status(400).json({
        success: false,
        error: emailVerification.error
      });
    }

    console.log(`[Contact Form Submission] Name: ${name}, Email: ${email}, Phone: ${phone || "None"}`);

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpUser || !smtpPass) {
      console.warn("⚠️ SMTP credentials (SMTP_USER / SMTP_PASS) are not configured in the environment variables.");
      console.warn(`[Local Fallback Capture]
Name: ${name}
Email: ${email}
Phone: ${phone || "None"}
Message: ${message}
`);
      return res.status(200).json({
        success: true,
        simulated: true,
        message: "Your message was captured! However, real email transmission requires SMTP_USER and SMTP_PASS variables to be configured in your environment settings."
      });
    }

    try {
      const nodemailer = await import("nodemailer");
      const host = process.env.SMTP_HOST || "smtp.gmail.com";
      const port = parseInt(process.env.SMTP_PORT || "587");
      const recipient = process.env.CONTACT_RECIPIENT_EMAIL || "tanvidalvi552@gmail.com";

      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const mailOptions = {
        from: `"${name}" <${smtpUser}>`,
        replyTo: email,
        to: recipient,
        subject: `[The Engineering Lab] New Contact from ${name}`,
        text: `New contact form submission from your portfolio:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px; background-color: #fcfcfc;">
            <h2 style="color: #22d3ee; border-bottom: 1px solid #eeeeee; padding-bottom: 10px; margin-top: 0;">New Contact Form Submission</h2>
            <p style="font-size: 14px; color: #333333;">You received a new message from your portfolio contact form:</p>
            <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
              <tr style="background-color: #f5f5f5;">
                <td style="padding: 10px; font-weight: bold; width: 120px; border: 1px solid #dddddd;">Name:</td>
                <td style="padding: 10px; border: 1px solid #dddddd;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; font-weight: bold; border: 1px solid #dddddd;">Email:</td>
                <td style="padding: 10px; border: 1px solid #dddddd;"><a href="mailto:${email}" style="color: #22d3ee; text-decoration: none;">${email}</a></td>
              </tr>
              <tr style="background-color: #f5f5f5;">
                <td style="padding: 10px; font-weight: bold; border: 1px solid #dddddd;">Phone:</td>
                <td style="padding: 10px; border: 1px solid #dddddd;">${phone || "Not provided"}</td>
              </tr>
            </table>
            <div style="background-color: #ffffff; border-left: 4px solid #22d3ee; padding: 15px; margin-top: 15px; border-radius: 4px; box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);">
              <h3 style="margin-top: 0; font-size: 14px; color: #555555;">Message Content / Idea:</h3>
              <p style="font-size: 13px; color: #555555; line-height: 1.6; white-space: pre-wrap; margin-bottom: 0;">${message}</p>
            </div>
            <p style="font-size: 11px; color: #999999; margin-top: 25px; text-align: center; border-top: 1px solid #eeeeee; padding-top: 15px;">
              Sent from your portfolio digital headquarters: The Engineering Lab.
            </p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log(`✉️ Email successfully transmitted to ${recipient}`);
      return res.status(200).json({ 
        success: true, 
        message: "Your message has been successfully transmitted via email!" 
      });
    } catch (error: any) {
      console.error("❌ Nodemailer failed to transmit email:", error);
      return res.status(500).json({
        success: false,
        error: error.message || "Failed to transmit email due to an internal server error."
      });
    }
  });

  // Vite development middleware vs Static Production files serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted successfully.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static build file server mounted successfully.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
