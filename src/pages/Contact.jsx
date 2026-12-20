import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    alert("Thank you! Your message has been submitted successfully.");

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="contact">
      <div className="page-heading">
        <h1>Contact Us</h1>
        <p>Have questions or suggestions? We'd love to hear from you.</p>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            If you have any questions or feedback about TaskFlow, feel free to
            send us a message.
          </p>

          <div className="contact-item">
            <span>📧</span>
            <div>
              <strong>Email Support</strong>
              <p>support@taskflow.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>💬</span>
            <div>
              <strong>Feedback</strong>
              <p>Share your ideas with us.</p>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send a Message</h2>

          <form onSubmit={handleSubmit}>
            <label>Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Message</label>
            <textarea
              placeholder="Write your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />

            <button type="submit">Send Message →</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
