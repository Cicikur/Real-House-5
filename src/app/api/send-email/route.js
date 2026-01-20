// app/api/send-email/route.js
import { NextResponse } from 'next/server';
import emailjs from '@emailjs/browser';

export async function POST(request) {
    try {
        const formData = await request.json();

        // Configure emailjs with your user ID
        emailjs.init("cAlQaKQsTk7uY5ZBj"); // Your public key

        // Send the email
        const response = await emailjs.send(
            "service_astzx2r", // Your EmailJS service ID
            "template_5kqtr7m", // Your EmailJS template ID
            formData
        );

        console.log("Email sent successfully:", response);

        return NextResponse.json({
            success: true,
            message: 'Email sent successfully',
            data: response
        });
    } catch (error) {
        console.error("Error sending email:", error);
        return NextResponse.json({
            success: false,
            message: error.message || 'Something went wrong'
        }, { status: 500 });
    }
}