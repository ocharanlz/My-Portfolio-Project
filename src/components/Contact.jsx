import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { personalInfo } from "../data/portfolioData";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="border-t border-violet-100 bg-lavender-50 py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-800">
            <FiMail className="h-3.5 w-3.5" />
            Get in Touch
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-black sm:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-2 max-w-2xl text-justify text-sm text-zinc-800 sm:text-base">
            Open to OJT opportunities, web development collaborations, and UI
            design projects. Feel free to reach out directly.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 lg:col-span-5"
          >
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-4 rounded-2xl border border-violet-200 bg-white p-5 shadow-card transition hover:border-violet-400"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <FiMail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                  Email
                </p>
                <p className="break-all font-semibold text-black">
                  {personalInfo.email}
                </p>
              </div>
            </a>

            <a
              href={`tel:${personalInfo.phone}`}
              className="flex items-center gap-4 rounded-2xl border border-violet-200 bg-white p-5 shadow-card transition hover:border-violet-400"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <FiPhone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                  Phone
                </p>
                <p className="font-semibold text-black">{personalInfo.phone}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-violet-200 bg-white p-5 shadow-card">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                <FiMapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-600">
                  Location
                </p>
                <p className="font-semibold text-black">
                  {personalInfo.location}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Direct Message Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-violet-200 bg-white p-6 shadow-card sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-black sm:text-xl">
                Send a Direct Message
              </h3>
              <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-black">
                Fast Response
              </span>
            </div>

            {sent ? (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-violet-200 bg-lavender-50 px-6 py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-soft">
                  <FiSend className="h-5 w-5" />
                </span>

                <h4 className="mt-4 font-display text-xl font-bold text-black">
                  Message Sent Successfully
                </h4>

                <p className="mt-1.5 text-sm font-semibold text-violet-700">
                  Email app opened via direct mailto link.
                </p>

                <p className="mt-2 max-w-md text-sm text-zinc-700">
                  Thank you for reaching out. {personalInfo.name} will review
                  your inquiry and respond promptly.
                </p>

                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 inline-flex items-center justify-center rounded-full bg-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-violet-700"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-black">
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-violet-200 bg-lavender-50/60 px-4 py-2.5 text-sm text-black placeholder:text-zinc-500 focus:border-violet-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-black">
                      Your Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="youremail@gmail.com"
                      className="w-full rounded-xl border border-violet-200 bg-lavender-50/60 px-4 py-2.5 text-sm text-black placeholder:text-zinc-500 focus:border-violet-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="mb-1.5 block text-xs font-semibold text-black">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Write your message here..."
                    className="w-full rounded-xl border border-violet-200 bg-lavender-50/60 px-4 py-2.5 text-sm text-black placeholder:text-zinc-500 focus:border-violet-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="mt-5">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-violet-700 sm:w-auto"
                  >
                    <FiSend className="h-4 w-4" />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
