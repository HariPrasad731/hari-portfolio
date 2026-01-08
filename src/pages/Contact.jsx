import { useState } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }

    alert("Message sent successfully 🚀");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <>
      {/* HEADER */}
      <Navbar />

      {/* PAGE */}
      <section className="bg-dark min-h-screen pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 space-y-10">

          {/* PAGE TITLE */}
          <div className="bg-[#151a21] rounded-xl py-8 flex justify-center">
            <h1 className="text-white text-5xl font-extrabold tracking-wide">
              CONTACT
            </h1>
          </div>

          {/* CONTACT CARD */}
          <div className="bg-neon rounded-2xl p-12 grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* LEFT */}
            <div>
              <h2 className="font-display text-dark text-[64px] leading-[0.95] mb-6">
                Get in Touch
              </h2>

              <p className="text-dark/80 max-w-md leading-relaxed">
                If you are interested in my work or want to provide feedback
                about this website, I am open to exchanging ideas.
              </p>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* NAME */}
              <div>
                <label className="block text-dark font-medium mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-lg px-4 py-3 outline-none text-dark"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block text-dark font-medium mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg px-4 py-3 outline-none text-dark"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="block text-dark font-medium mb-2">
                  Message
                </label>
                <textarea
                  rows="6"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full rounded-lg px-4 py-3 outline-none resize-none text-dark"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full bg-[#0f141b] text-neon py-3 rounded-lg font-medium hover:opacity-90 transition"
              >
                Send
              </button>

            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
