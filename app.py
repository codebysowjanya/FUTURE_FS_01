from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os
import smtplib
from email.message import EmailMessage
load_dotenv()
app = Flask(__name__)
CORS(app)
EMAIL_ADDRESS = os.getenv("EMAIL_ADDRESS")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")
@app.route("/", methods=["GET"])
def home():
    return "Backend is running ✅"
@app.route("/send-email", methods=["POST"])
def send_email():
    try:
        if not EMAIL_ADDRESS or not EMAIL_PASSWORD:
            return jsonify({
                "success": False,
                "message": "❌ EMAIL_ADDRESS / EMAIL_PASSWORD not loaded. Check your .env file!"
            }), 500
        data = request.get_json()
        name = data.get("name", "").strip()
        email = data.get("email", "").strip()
        message = data.get("message", "").strip()
        if not name or not email or not message:
            return jsonify({"success": False, "message": "All fields are required!"}), 400
        msg = EmailMessage()
        msg["Subject"] = f"Portfolio Contact Form - From {name}"
        msg["From"] = EMAIL_ADDRESS
        msg["To"] = EMAIL_ADDRESS
        msg.set_content(
            f"✅ New message from your portfolio:\n\n"
            f"Name: {name}\n"
            f"Email: {email}\n\n"
            f"Message:\n{message}\n"
        )
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as smtp:
            smtp.login(EMAIL_ADDRESS, EMAIL_PASSWORD)
            smtp.send_message(msg)
        return jsonify({"success": True, "message": "✅ Email sent successfully!"})
    except Exception as e:
        return jsonify({"success": False, "message": f"❌ Error: {str(e)}"}), 500
if __name__ == "__main__":
    app.run(debug=True)