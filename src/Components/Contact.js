import { useState } from "react";
import emailjs from "@emailjs/browser";
import { EMAIL, PHONE, socials } from "../data";
import Playground from "./Playground";

const links = [...socials, { name: PHONE, url: `tel:${PHONE.replace(/\s/g, "")}` }];

const Contact = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const sendEmail = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm("service_5lhljv5", "template_fxvouda", form, "pU6ckL_4izar_lfxg");
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="wrap scroll-mt-[4.5rem] pt-28 md:pt-40">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="font-serif text-[clamp(5rem,12vw,10rem)] leading-[0.9] tracking-[-0.035em]">
            Let's <em className="text-leaf">talk.</em>
          </h2>
          <p className="mt-8 max-w-[36ch] text-xl leading-relaxed">
            I'm looking for software and AI/ML engineering roles, and I'm available now. Write to me here, or email{" "}
            <a href={`mailto:${EMAIL}`} className="link break-words">
              {EMAIL}
            </a>
            .
          </p>
        </div>

        <form onSubmit={sendEmail} className="space-y-5 rounded-2xl bg-sage p-6 md:p-9">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              Name
              <input type="text" name="name" autoComplete="name" required className="field" />
            </label>
            <label className="block">
              Email
              <input type="email" name="email" autoComplete="email" required className="field" />
            </label>
          </div>
          <label className="block">
            Subject
            <input type="text" name="subject" required className="field" />
          </label>
          <label className="block">
            Message
            <textarea name="message" rows="5" required className="field resize-y" />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="button w-full disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          <div role="status">
            {status === "sent" && <p>Message sent. I'll reply by email.</p>}
            {status === "failed" && (
              <p>
                Your message could not be sent. Please email me at{" "}
                <a href={`mailto:${EMAIL}`} className="link">
                  {EMAIL}
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>

      <ul className="mt-24 border-t border-ink">
        {links.map(({ name, url }) => (
          <li key={name}>
            <a
              href={url}
              {...(url.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
              className="group flex items-center justify-between border-b border-line py-5 font-serif text-3xl tracking-[-0.02em] transition-colors duration-200 hover:text-leaf md:text-4xl"
            >
              <span className="transition-transform duration-300 ease-out motion-safe:group-hover:translate-x-4">
                {name}
              </span>
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-7 w-7 transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
              >
                <path d="M6 18L18 6M8 6h10v10" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
      <footer className="mt-16 pb-10 md:mt-24 md:pb-28">
        <Playground>
          <p className="text-muted">Adetayo Ayodeji</p>
        </Playground>
      </footer>
    </section>
  );
};

export default Contact;
