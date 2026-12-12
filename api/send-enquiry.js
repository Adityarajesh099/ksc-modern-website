
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed",
    });
  }

  try {
    const {
      name,
      company,
      email,
      phone,
      enquiryType,
      service,
      location,
      subject,
      message,
    } = req.body || {};

    // Validate required fields
    const requiredFields = [
      name,
      company,
      email,
      phone,
      enquiryType,
      location,
      message,
    ];

    if (
      requiredFields.some(
        (field) => typeof field !== "string" || !field.trim()
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required fields.",
      });
    }

    if (
      name.length > 150 ||
      company.length > 150 ||
      email.length > 254 ||
      phone.length > 50 ||
      message.length > 10000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields are too long.",
      });
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const { data, error } = await resend.emails.send({
      from: "KSC Website <website@ksc-sa.com>",
      to: ["adityarajesh099@gmail.com"],
      replyTo: email.trim(),
      subject: `KSC Website Enquiry: ${subject?.trim() || enquiryType}`,
      text: `
NEW ENQUIRY FROM KSC WEBSITE

Full Name: ${name}
Company: ${company}
Email: ${email}
Phone: ${phone}

Enquiry Type: ${enquiryType}
Service: ${service || "Not specified"}
Location: ${location}
Subject: ${subject || "Not provided"}

Message:
${message}
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return res.status(500).json({
        success: false,
        message: "Unable to send your enquiry. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Your enquiry has been sent successfully.",
    });

  } catch (error) {
    console.error("Enquiry API error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
}
