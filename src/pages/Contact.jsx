function Contact() {
  return (
    <div className="contact">
      <h1>Contact Us</h1>

      <p>Have any questions or suggestions? Feel free to contact us.</p>

      <form>
        <label>Your Name</label>
        <input type="text" placeholder="Enter your name" />

        <label>Email Address</label>
        <input type="email" placeholder="Enter your email" />

        <label>Message</label>
        <textarea placeholder="Write your message" />

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
