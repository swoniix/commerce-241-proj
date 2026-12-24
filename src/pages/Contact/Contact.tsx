import { useContext } from "react";
import AppContext from "../../features/context/lib/AppContext";
import "./ui/Contact.css";

export default function Contact() {
  const { addToast, theme } = useContext(AppContext);

  const sendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addToast({
      id: undefined,
      title: "Message sent",
      message: "Thank you. The team will contact you soon.",
    });
    event.currentTarget.reset();
  };

  return (
    <section className="contact-page">
      <div className="contact-info">
        <div>
          <h1>Contact us</h1>
          <p>
            Have a question or need help with an order? Send us a message and
            leave your contact details. Our team will get back to you.
          </p>
        </div>
      </div>

      <form
        className="contact-form"
        onSubmit={sendMessage}
        style={{
          backgroundColor: theme?.colorScheme.surfaceContainerHigh,
          color: theme?.colorScheme.onSurface,
        }}
      >
        <h2>Send us a message</h2>

        <label>
          Full name
          <input name="name" type="text" autoComplete="name" required />
        </label>

        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>

        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            pattern="[+]?[0-9() -]{9,18}"
            title="Enter a valid phone number"
            required
          />
        </label>

        <label>
          Message
          <textarea name="message" rows={5} required />
        </label>

        <button className="contact-submit" type="submit">Send message</button>
      </form>
    </section>
  );
}
