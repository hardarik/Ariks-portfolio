"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import PixelWindow from "@/components/PixelWindow";
import PixelButton from "@/components/PixelButton";
import { siteConfig } from "@/lib/data";
import { pixelFadeInUp, pixelFadeInLeft, pixelFadeInRight, staggerContainer, viewportOnce } from "@/lib/animations";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "2ece0a34-3530-4ad9-920f-2b03867d23f9",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      alert("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: "🔗", label: "LINKEDIN", href: siteConfig.linkedin },
    { icon: "◇", label: "GITHUB", href: siteConfig.github },
    { icon: "✉", label: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: "☎", label: siteConfig.phone, href: `tel:${siteConfig.phone}` },
  ];

  return (
    <section id="contact" className="section relative z-10" style={{ background: "rgba(15, 23, 42, 0.4)" }}>
      <SectionHeading title="Message" subtitle="Drop a letter in the pixel mailbox" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {/* Contact info */}
        <motion.div
          className="col-span-1"
          variants={pixelFadeInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <PixelWindow title="CONTACTS" color="cyan" animate={false}>
            <div className="space-y-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-3 py-2 transition-colors group"
                >
                  <span className="text-lg">{link.icon}</span>
                  <span
                    className="group-hover:text-white transition-colors"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "8px",
                      color: "var(--text-secondary)",
                    }}
                  >
                    {link.label}
                  </span>
                </a>
              ))}
            </div>

            {/* Pixel mailbox decoration */}
            <div className="mt-6 pt-4" style={{ borderTop: "1px solid rgba(79, 195, 247, 0.1)" }}>
              <motion.div
                className="text-center text-4xl"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                📮
              </motion.div>
            </div>
          </PixelWindow>
        </motion.div>

        {/* Contact form */}
        <motion.div
          className="col-span-1"
          variants={pixelFadeInRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <PixelWindow title="COMPOSE MESSAGE" animate={false}>
            {submitted ? (
              <motion.div
                className="text-center py-8"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p className="text-4xl mb-4">✓</p>
                <p
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "10px",
                    color: "var(--pixel-green)",
                    marginBottom: "8px",
                  }}
                >
                  MESSAGE SENT!
                </p>
                <p style={{ color: "var(--text-secondary)" }}>
                  Thanks for reaching out. I&apos;ll respond soon!
                </p>
                <p className="quest-xp mt-3">REWARD: +100 XP</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    className="block mb-1"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "8px",
                      color: "var(--text-muted)",
                    }}
                  >
                    NAME
                  </label>
                  <input
                    type="text"
                    required
                    className="pixel-input"
                    placeholder="Enter your name..."
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div>
                  <label
                    className="block mb-1"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "8px",
                      color: "var(--text-muted)",
                    }}
                  >
                    EMAIL
                  </label>
                  <input
                    type="email"
                    required
                    className="pixel-input"
                    placeholder="Enter your email..."
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div>
                  <label
                    className="block mb-1"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "8px",
                      color: "var(--text-muted)",
                    }}
                  >
                    MESSAGE
                  </label>
                  <textarea
                    required
                    rows={5}
                    className="pixel-input resize-none"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <PixelButton variant="primary" className="w-full">
                  {isSubmitting ? "SENDING..." : "✉ SEND MESSAGE"}
                </PixelButton>
              </form>
            )}
          </PixelWindow>
        </motion.div>
      </div>
    </section>
  );
}
