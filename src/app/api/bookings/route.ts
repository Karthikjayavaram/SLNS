import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Booking from '@/models/Booking';
import { getAdminFromRequest } from '@/lib/auth';
import { sendEmail } from '@/lib/mail';

// GET: Retrieve all bookings (Admin only)
export async function GET(req: Request) {
  try {
    await dbConnect();
    const admin = getAdminFromRequest(req);
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Sort bookings by creation date descending
    const bookings = await Booking.find({}).sort({ createdAt: -1 });
    return NextResponse.json(bookings);
  } catch (error: any) {
    console.error('GET bookings error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST: Create a booking request (Public)
export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    const { name, phone, email, eventType, eventDate, location, budget, specialRequirements } = body;

    // Validate required fields
    if (!name || !phone || !eventType || !eventDate || !location) {
      return NextResponse.json(
        { error: 'Name, phone, event type, event date, and location are required' },
        { status: 400 }
      );
    }

    const booking = new Booking({
      name,
      phone,
      email,
      eventType,
      eventDate: new Date(eventDate),
      location,
      budget: budget ? Number(budget) : undefined,
      specialRequirements,
    });

    await booking.save();

    // Send confirmation email if email is provided
    if (email) {
      const emailSubject = `Booking Request Received - SLNS Events`;
      const emailText = `Hello ${name},\n\nThank you for reaching out to SLNS Events. We have received your booking request for a ${eventType} decoration on ${new Date(eventDate).toLocaleDateString()} at ${location}.\nOur team will review your requirements and get in touch with you at ${phone} shortly.\n\nBest Regards,\nSLNS Events Team`;
      
      const emailHtml = `
        <div style="font-family: 'Playfair Display', serif, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2d1b7; background-color: #fffdfa;">
          <h2 style="color: #aa7c11; border-bottom: 2px solid #aa7c11; padding-bottom: 10px; text-align: center;">SLNS Events</h2>
          <p>Dear <strong>${name}</strong>,</p>
          <p>Thank you for choosing <strong>SLNS Events</strong> for your decoration needs. We have successfully received your booking request!</p>
          <div style="background-color: #fcf9f2; padding: 15px; border-left: 4px solid #aa7c11; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #aa7c11;">Event Summary:</h3>
            <p style="margin: 5px 0;"><strong>Event Type:</strong> ${eventType}</p>
            <p style="margin: 5px 0;"><strong>Event Date:</strong> ${new Date(eventDate).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
            <p style="margin: 5px 0;"><strong>Location:</strong> ${location}</p>
            ${budget ? `<p style="margin: 5px 0;"><strong>Budget:</strong> ₹${budget}</p>` : ''}
          </div>
          <p>Our team is reviewing your details and we will call you at <strong>${phone}</strong> shortly to discuss the decor suggestions and pricing packages.</p>
          <p>If you have any urgent queries, feel free to call or message us directly on WhatsApp!</p>
          <hr style="border: 0; border-top: 1px solid #e2d1b7; margin: 20px 0;" />
          <p style="font-size: 12px; color: #888; text-align: center;">"We Design Your Beautiful Moments"</p>
        </div>
      `;
      
      // Async send email in background without blocking API response
      sendEmail({
        to: email,
        subject: emailSubject,
        text: emailText,
        html: emailHtml,
      }).catch((err) => console.error('Error sending confirmation email:', err));
    }

    return NextResponse.json({ success: true, booking }, { status: 201 });
  } catch (error: any) {
    console.error('POST booking error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
