"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getOtpEmailTemplate = void 0;
const getOtpEmailTemplate = (otp) => `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Montserrat', sans-serif; background-color: #000000; color: #ffffff; padding: 20px; }
    .container { max-width: 600px; margin: 0 auto; background-color: #0a0a0a; border-radius: 16px; overflow: hidden; border: 1px solid #333; }
    .header { background: linear-gradient(135deg, #7C3AED 0%, #5B21B6 100%); padding: 30px; text-align: center; }
    .content { padding: 40px; text-align: center; }
    .otp-box { font-size: 36px; font-weight: 900; letter-spacing: 8px; color: #7C3AED; background: #111; padding: 20px; border-radius: 12px; border: 2px dashed #333; margin: 30px 0; display: inline-block; }
    .footer { padding: 20px; text-align: center; color: #666; font-size: 12px; border-top: 1px solid #222; }
    h1 { margin: 0; font-size: 24px; text-transform: uppercase; letter-spacing: 2px; }
    p { color: #ccc; line-height: 1.6; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 style="color: white;">FDFS Premiere</h1>
    </div>
    <div class="content">
      <h2 style="color: white; margin-bottom: 10px;">Password Reset Request</h2>
      <p>You requested to reset your password. Use the code below to complete the process. This code is valid for 10 minutes.</p>
      
      <div class="otp-box">${otp}</div>
      
      <p style="font-size: 14px; color: #888;">If you didn't request this, you can safely ignore this email.</p>
    </div>
    <div class="footer">
      &copy; ${new Date().getFullYear()} FDFS Premiere Platform. All rights reserved.
    </div>
  </div>
</body>
</html>
`;
exports.getOtpEmailTemplate = getOtpEmailTemplate;
