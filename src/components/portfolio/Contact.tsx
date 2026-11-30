
import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Check,
} from "lucide-react";
import { SectionHeading } from "./About";
import { toast } from "sonner";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const formData = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      subject: (form.elements.namedItem("subject") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      setLoading(true);

      const response = await fetch(
        "https://blog-backend-rho-one.vercel.app/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setSent(true);
      form.reset();

      toast.success("Message sent successfully!", {
        description: "Thanks for contacting me. I'll get back to you soon.",
      });

      setTimeout(() => setSent(false), 4000);
    } catch (error) {
      console.error("Contact form error:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const contactDetails = [
    {
      Icon: Mail,
      label: "Email",
      value: "rahulgirmaji2505@gmail.com",
      href: "mailto:rahulgirmaji2505@gmail.com",
    },
    {
      Icon: Phone,
      label: "Phone",
      value: "+91 90217 10342",
      href: "tel:+919021710342",
    },
    {
      Icon: MapPin,
      label: "Location",
      value: "Pune, Maharashtra, India",
    },
  ];

  const socialLinks = [
    {
      Icon: Github,
      link: "https://github.com/girmajirahul",
      label: "GitHub",
    },
    {
      Icon: Linkedin,
      link: "https://www.linkedin.com/in/rahul-girmaji",
      label: "LinkedIn",
    },
    {
      Icon: Mail,
      link: "mailto:rahulgirmaji2505@gmail.com",
      label: "Email",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-16 sm:py-20"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
        w-[350px] h-[350px] sm:w-[500px] sm:h-[500px]
        rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ background: "var(--neon-purple)" }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">

        {/* Heading */}
        <SectionHeading
          eyebrow="// Get in Touch"
          title="Let's build"
          gradient="together"
        />

        {/* Main Content */}
        <div
          className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12
          mt-10 sm:mt-12 max-w-6xl mx-auto"
        >
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-5"
          >
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md">
              Have a project in mind, an opportunity, or just want to chat
              about tech? I'd love to hear from you.
            </p>

            {/* Contact Cards */}
            <div className="space-y-3">
              {contactDetails.map(({ Icon, label, value, href }) => {
                const content = (
                  <>
                    <div
                      className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl
                      flex items-center justify-center shrink-0"
                      style={{ background: "var(--gradient-primary)" }}
                    >
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-muted-foreground font-mono mb-0.5">
                        {label}
                      </p>
                      <p className="text-sm sm:text-base font-semibold break-words">
                        {value}
                      </p>
                    </div>
                  </>
                );

                return href ? (
                  <motion.a
                    key={label}
                    href={href}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 glass rounded-xl p-3 sm:p-4
                    hover:border-primary/40 transition-colors"
                  >
                    {content}
                  </motion.a>
                ) : (
                  <div
                    key={label}
                    className="flex items-center gap-3 glass rounded-xl p-3 sm:p-4"
                  >
                    {content}
                  </div>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map(({ Icon, link, label }) => (
                <motion.a
                  key={label}
                  href={link}
                  target={link.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.08, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center
                  rounded-xl glass hover:text-primary
                  hover:border-primary/40 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={onSubmit}
            className="glass-strong rounded-2xl sm:rounded-3xl
            p-5 sm:p-6 md:p-7 space-y-4 relative overflow-hidden"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <FloatingInput
                label="Your Name"
                name="name"
                type="text"
                required
              />

              <FloatingInput
                label="Email Address"
                name="email"
                type="email"
                required
              />
            </div>

            <FloatingInput
              label="Subject"
              name="subject"
              type="text"
              required
            />

            <FloatingTextarea
              label="Message"
              name="message"
              required
            />

            <motion.button
              type="submit"
              disabled={loading || sent}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full min-h-12 inline-flex items-center justify-center
              gap-2 rounded-full px-5 py-3 text-sm sm:text-base
              font-semibold text-primary-foreground transition-all
              hover:shadow-[0_0_25px_var(--neon-blue)]
              disabled:opacity-70 disabled:cursor-not-allowed"
              style={{ background: "var(--gradient-primary)" }}
            >
              {sent ? (
                <>
                  <Check className="w-5 h-5" />
                  Message Sent!
                </>
              ) : loading ? (
                "Sending..."
              ) : (
                <>
                  Send Message
                  <Send className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

/* Floating Input */

function FloatingInput({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div className="relative">
      <input
        {...props}
        placeholder=" "
        className="peer w-full min-w-0 bg-input/50 border border-border
        rounded-xl px-4 pt-5 pb-2 text-sm sm:text-base text-foreground
        outline-none focus:border-primary transition-colors"
      />

      <label
        className="absolute left-4 top-3.5 text-sm text-muted-foreground
        transition-all peer-focus:top-1.5 peer-focus:text-xs
        peer-focus:text-primary
        peer-[:not(:placeholder-shown)]:top-1.5
        peer-[:not(:placeholder-shown)]:text-xs
        pointer-events-none"
      >
        {label}
      </label>
    </div>
  );
}

/* Floating Textarea */

function FloatingTextarea({
  label,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <div className="relative">
      <textarea
        {...props}
        placeholder=" "
        rows={4}
        className="peer w-full min-w-0 bg-input/50 border border-border
        rounded-xl px-4 pt-5 pb-2 text-sm sm:text-base text-foreground
        outline-none focus:border-primary transition-colors resize-none"
      />

      <label
        className="absolute left-4 top-3.5 text-sm text-muted-foreground
        transition-all peer-focus:top-1.5 peer-focus:text-xs
        peer-focus:text-primary
        peer-[:not(:placeholder-shown)]:top-1.5
        peer-[:not(:placeholder-shown)]:text-xs
        pointer-events-none"
      >
        {label}
      </label>
    </div>
  );
}

/* Footer */

export function Footer() {
  const socialLinks = [
    {
      Icon: Github,
      link: "https://github.com/girmajirahul",
      label: "GitHub",
    },
    {
      Icon: Linkedin,
      link: "https://www.linkedin.com/in/rahul-girmaji",
      label: "LinkedIn",
    },
    {
      Icon: Mail,
      link: "mailto:rahulgirmaji2505@gmail.com",
      label: "Email",
    },
  ];

  return (
    <footer className="relative border-t border-border py-5 sm:py-6">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center
        justify-between gap-4">

          <p className="text-xs sm:text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} Rahul Girmaji — Built with{" "}
            <span className="text-gradient font-semibold">
              React & Passion
            </span>
          </p>

          <div className="flex items-center gap-2">
            {socialLinks.map(({ Icon, link, label }) => (
              <motion.a
                key={label}
                href={link}
                target={link.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-9 h-9 flex items-center justify-center
                rounded-full glass hover:text-primary transition-colors"
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
}
