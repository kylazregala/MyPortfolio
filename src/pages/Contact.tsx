
function Contact() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:kylaregala95@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <main>
      <h1>Contact Me</h1>

      <p>
        Have a question, project idea, or opportunity?
        Feel free to get in touch. I would love to hear from you!
      </p>

      <h2>Get in Touch</h2>

      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:kylaregala95@gmail.com">
          kylaregala95@gmail.com
        </a>
      </p>

      <h2>Send Me a Message</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Enter your name"
          required
        />

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          required
        />

        <label htmlFor="message">Message:</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Write your message here..."
          required
        />

        <button type="submit">Send Message</button>
      </form>
    </main>
  );
}

export default Contact;
