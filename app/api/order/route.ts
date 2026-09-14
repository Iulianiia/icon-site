import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  const data = await req.json();
  const { order, customer } = data;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const attachments = [];
  if (order?.iconImage) {
    try {
      const imagePath = path.join(process.cwd(), "public", order.iconImage);
      const content = fs.readFileSync(imagePath);
      attachments.push({
        filename: path.basename(order.iconImage),
        content,
      });
    } catch (e) {
      console.error("Failed to attach icon image", e);
    }
  }

  const orderDetails = `
Category: ${order?.category}
Icon: ${order?.icon}
Size: ${order?.size}
Nimbus (Halo): ${order?.nimbus}
Background: ${order?.background}
Raised borders: ${order?.polya}
Board: ${order?.board}
Embossing: ${order?.embossing}
Default configuration: ${order?.isDefault ? "Yes" : "No"}

Message:
${order?.message}

Attached reference photo: ${order?.photoName || "None"}

Total: $${order?.total}
`;

  const customerDetails = `
Name: ${customer?.firstName} ${customer?.lastName}
Email: ${customer?.email}
Email (extra): ${customer?.emailExtra || "-"}
Phone: ${customer?.phone}
Phone (extra): ${customer?.phoneExtra || "-"}
Country: ${customer?.country}
Address line 1: ${customer?.addressLine1}
Address line 2: ${customer?.addressLine2 || "-"}
City: ${customer?.city}
State / Province / Region: ${customer?.region || "-"}
Postal code: ${customer?.postalCode || "-"}
`;

  // Email to the iconographer
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: "iuliania21212@gmail.com",
    replyTo: customer?.email || undefined,
    subject: "New order",
    text: `
New order:
${orderDetails}
Customer details:
${customerDetails}
    `,
    attachments,
  });

  // Confirmation copy to the customer
  if (customer?.email) {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: customer.email,
      subject: "Your order confirmation",
      text: `
Dear ${customer?.firstName || "customer"},

Thank you for your order! Below is a copy of the details you submitted.
The iconographer will contact you shortly to discuss payment and delivery.

Your order:
${orderDetails}
Your contact details:
${customerDetails}
      `,
      attachments,
    });
  }

  return Response.json({ success: true });
}
