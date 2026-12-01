import { useState } from 'react';

function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    let validationMessage = '';

    if (!name.trim() || !email.trim() || !message.trim()) {
      validationMessage = 'Please fill out all fields.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      validationMessage = 'Please enter a valid email address.';
    }

    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    setSuccess(`Salamat, ${name}! Your food suggestion was submitted successfully.`);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section className="contact-form-section">
      <h2>Get in Touch</h2>
      <p>
        Have a local food recommendation, a suggestion, or a story about
        Leyte's food culture? We'd love to hear from you! Share your thoughts
        and help us discover more of Leyte's local flavors.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            placeholder="Your Message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="4"
            required
          />
        </div>

        <button type="submit" className="primary-button">Submit</button>
        {error && <p className="form-message form-error" role="alert">{error}</p>}
        {success && <p className="form-message form-success" role="status">{success}</p>}

        <p><i>Note: This is a demonstration form. Your message will not be sent or stored.</i></p>
      </form>
    </section>
  );
}

export default ContactForm;
