import { NextRequest } from 'next/server';
import { sendEmail } from '@/lib/backend/email';
import { ApiResponse } from '@/lib/backend/response';
import { z } from 'zod';
import { validateRequest } from '@/lib/backend/validation';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone number must be at least 10 digits'),
  service: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  consent: z.boolean().refine(val => val === true, 'You must agree to continue'),
});

export async function POST(request: NextRequest) {
  try {
    // Validate request body
    const validation = await validateRequest(request, contactSchema);
    
    if (validation.error) {
      return validation.error;
    }

    const { name, email, phone, service, message } = validation.data!;

    // Send email notification to admin
    const adminEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #004D40 0%, #00695C 100%); padding: 30px; text-align: center;">
          <h1 style="color: white; margin: 0;">New Contact Form Submission</h1>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9;">
          <h2 style="color: #004D40; margin-top: 0;">Contact Details</h2>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <p style="margin: 10px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 10px 0;"><strong>Phone:</strong> ${phone}</p>
            ${service ? `<p style="margin: 10px 0;"><strong>Service:</strong> ${service}</p>` : ''}
          </div>

          <div style="background: white; padding: 20px; border-radius: 8px;">
            <h3 style="color: #004D40; margin-top: 0;">Message</h3>
            <p style="white-space: pre-wrap; color: #333;">${message}</p>
          </div>

          <div style="margin-top: 20px; padding: 15px; background: #E8F5E9; border-left: 4px solid #4CAF50; border-radius: 4px;">
            <p style="margin: 0; color: #2E7D32;">
              <strong>Action Required:</strong> Please respond to this inquiry within 24 hours.
            </p>
          </div>
        </div>
        
        <div style="background: #004D40; padding: 20px; text-align: center;">
          <p style="color: white; margin: 0; font-size: 12px;">
            Corporate Sathi - Contact Form Notification
          </p>
        </div>
      </div>
    `;

    // Send email to admin
    await sendEmail(
      process.env.ADMIN_EMAIL || 'rittikhossen6820@gmail.com',
      `New Contact Form: ${name}`,
      adminEmailHtml
    );

    // Send confirmation email to customer
    const customerEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #004D40 0%, #00695C 100%); padding: 30px; text-align: center;">
          <h1 style="color: white; margin: 0;">Thank You for Contacting Us!</h1>
        </div>
        
        <div style="padding: 30px; background: #f9f9f9;">
          <p style="font-size: 16px; color: #333;">Hi ${name},</p>
          
          <p style="font-size: 14px; color: #666; line-height: 1.6;">
            Thank you for reaching out to Corporate Sathi! We've received your consultation request and our team will review it shortly.
          </p>

          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #004D40; margin-top: 0;">What happens next?</h3>
            <ul style="color: #666; line-height: 1.8;">
              <li>Our team will review your request within 24 hours</li>
              <li>You'll receive a call or email from our expert</li>
              <li>We'll discuss your requirements in detail</li>
              <li>Get a personalized solution for your business</li>
            </ul>
          </div>

          <div style="background: #E3F2FD; padding: 20px; border-radius: 8px; border-left: 4px solid #2196F3;">
            <h3 style="color: #1565C0; margin-top: 0;">Your Submission Details</h3>
            <p style="margin: 5px 0; color: #333;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 5px 0; color: #333;"><strong>Phone:</strong> ${phone}</p>
            ${service ? `<p style="margin: 5px 0; color: #333;"><strong>Service:</strong> ${service}</p>` : ''}
          </div>

          <p style="font-size: 14px; color: #666; margin-top: 20px;">
            If you have any urgent questions, feel free to call us at <strong>+91 1800-XXX-XXXX</strong>
          </p>
        </div>
        
        <div style="background: #004D40; padding: 20px; text-align: center;">
          <p style="color: white; margin: 0; font-size: 12px;">
            Corporate Sathi - Your Trusted Business Partner
          </p>
        </div>
      </div>
    `;

    await sendEmail(
      email,
      'Thank You for Contacting Corporate Sathi!',
      customerEmailHtml
    );

    return ApiResponse.success({ message: 'Contact form submitted successfully' });
  } catch (error) {
    console.error('Contact form error:', error);
    return ApiResponse.error('Failed to submit contact form');
  }
}
