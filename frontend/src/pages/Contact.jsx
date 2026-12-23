
import React, { useState } from "react";
import {
  FiCoffee,
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
} from "react-icons/fi";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const recipient = "your-email@example.com";

    const mailtoLink = `mailto:${recipient}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f8f8f4] text-[#252522]">

      {/* HERO SECTION */}
      <section className="bg-[#252522] px-5 py-20 text-center text-white sm:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-5 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ffffff18]">
              <FiCoffee size={27} />
            </div>
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#c9a77e]">
            We'd love to hear from you
          </p>

          <h1 className="mb-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Get in Touch
          </h1>

          <p className="mx-auto max-w-xl text-sm leading-7 text-[#c5c5bc] sm:text-base">
            Have a question, suggestion, or need some help?
            We're always happy to connect with coffee lovers
            and cafe owners.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">

        {/* CONTACT INFORMATION */}
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#98714e]">
            Contact Information
          </p>

          <h2 className="mb-5 text-3xl font-semibold tracking-tight">
            Let's start a conversation.
          </h2>

          <p className="mb-10 text-sm leading-7 text-[#77786f]">
            Whether you're looking to discover a cafe, manage
            your listing, or simply share feedback, feel free
            to reach out.
          </p>

          <div className="space-y-7">

            {/* EMAIL */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#eee9e1] text-[#856344]">
                <FiMail size={21} />
              </div>

              <div>
                <h3 className="mb-1 text-sm font-semibold">
                  Email Us
                </h3>
                <p className="text-sm text-[#77786f]">
                 nishanrai98@gmail.com
                </p>
              </div>
            </div>

            {/* PHONE */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#eee9e1] text-[#856344]">
                <FiPhone size={21} />
              </div>

              <div>
                <h3 className="mb-1 text-sm font-semibold">
                  Call Us
                </h3>
                <p className="text-sm text-[#77786f]">
                  +977 9841417181
                </p>
              </div>
            </div>

            {/* LOCATION */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#eee9e1] text-[#856344]">
                <FiMapPin size={21} />
              </div>

              <div>
                <h3 className="mb-1 text-sm font-semibold">
                  Our Location
                </h3>
                <p className="text-sm text-[#77786f]">
                  Kathmandu, Nepal
                </p>
              </div>
            </div>

            {/* HOURS */}
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#eee9e1] text-[#856344]">
                <FiClock size={21} />
              </div>

              <div>
                <h3 className="mb-1 text-sm font-semibold">
                  Availability
                </h3>
                <p className="text-sm text-[#77786f]">
                  Monday – Friday
                </p>
                <p className="text-sm text-[#77786f]">
                  9:00 AM – 5:00 PM
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* CONTACT FORM */}
        <div className="border border-[#e8e5dd] bg-white p-6 shadow-sm sm:p-9">
          <h2 className="mb-2 text-2xl font-semibold">
            Send us a message
          </h2>

          <p className="mb-8 text-sm text-[#77786f]">
            Fill out the form below and we'll be glad to hear from you.
          </p>

          {submitted && (
            <div className="mb-6 border border-[#d7e8d6] bg-[#f0f8ef] p-4 text-sm text-[#37643a]">
              Your email app should open with your message.
              Please send the email to complete your inquiry.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                className="w-full border border-[#e5e5df] bg-[#fdfdfb] px-4 py-3 text-sm outline-none transition focus:border-[#98714e]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full border border-[#e5e5df] bg-[#fdfdfb] px-4 py-3 text-sm outline-none transition focus:border-[#98714e]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is this about?"
                required
                className="w-full border border-[#e5e5df] bg-[#fdfdfb] px-4 py-3 text-sm outline-none transition focus:border-[#98714e]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Your Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows={5}
                required
                className="w-full resize-none border border-[#e5e5df] bg-[#fdfdfb] px-4 py-3 text-sm outline-none transition focus:border-[#98714e]"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 bg-[#292a26] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#806044]"
            >
              Send Message
              <FiSend size={17} />
            </button>

          </form>
        </div>
      </section>

      {/* BOTTOM SECTION */}
      <section className="border-t border-[#e8e5dd] bg-white px-5 py-12 text-center">
        <h2 className="mb-3 text-2xl font-semibold">
          Good coffee. Good conversations.
        </h2>

        <p className="mx-auto max-w-lg text-sm leading-7 text-[#77786f]">
          Cafe Manager brings cafe lovers and cafe owners
          together. Thank you for being part of our journey.
        </p>
      </section>

    </div>
  );
};

export default Contact;
