"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowRight, Bot, Cpu, Cog, ShieldHalf, CircuitBoard, 
  Building2, Network, Brain, Layers, ChevronRight, Mail, Phone, MapPin
} from "lucide-react";

// ---
// greyBLAK Technology Pvt. Ltd. — Single-file React landing page
// - TailwindCSS for styling
// - Framer Motion for subtle animations
// - Lucide icons
// How to use:
// 1) In a Vite React app, replace App.jsx with this file's default export (convert to .jsx if needed).
// 2) Or in Next.js, create app/page.tsx and paste this component.
// 3) Replace contact info (email/phone), logo, and copy.
// 4) Deploy on Vercel/Netlify.
// ---

export default function GreyBLAK() {
  const [submitting, setSubmitting] = useState(false);

  function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");
    const subject = encodeURIComponent(`Inquiry — greyBLAK website`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    setSubmitting(true);
    // Simple mailto flow (replace with backend or Formspree later)
    window.location.href = `mailto:contact@greyblak.com?subject=${subject}&body=${body}`;
    setTimeout(() => setSubmitting(false), 1200);
  }

  const features = [
    {
      icon: <Bot className="w-6 h-6" aria-hidden/>,
      title: "Robotics Integration",
      desc: "ROS 2 driven motion, perception, and safety for cobots and AMRs.",
    },
    {
      icon: <Brain className="w-6 h-6" aria-hidden/>,
      title: "Applied AI/ML",
      desc: "Computer vision, edge inference, and predictive maintenance pipelines.",
    },
    {
      icon: <Cpu className="w-6 h-6" aria-hidden/>,
      title: "Edge Systems",
      desc: "NVIDIA Jetson, ESP32, and microcontrollers orchestrated at scale.",
    },
    {
      icon: <ShieldHalf className="w-6 h-6" aria-hidden/>,
      title: "Industrial-Grade",
      desc: "Secure, reliable deployments with OTA, logging, and monitoring.",
    },
  ];

  const solutions = [
    {
      icon: <CircuitBoard className="w-5 h-5" aria-hidden/>,
      title: "Vision QA Station",
      points: ["Defect detection", "Barcode/OCR", "Real-time dashboards"],
    },
    {
      icon: <Cog className="w-5 h-5" aria-hidden/>,
      title: "Robotic Pick & Place",
      points: ["3D perception", "Path planning", "Safety zones"],
    },
    {
      icon: <Network className="w-5 h-5" aria-hidden/>,
      title: "Smart Factory Retrofit",
      points: ["OPC-UA/MQTT", "Digital twins", "OEE analytics"],
    },
  ];

  const industries = [
    { name: "Manufacturing", icon: <Building2 className="w-5 h-5" aria-hidden/> },
    { name: "Logistics", icon: <Layers className="w-5 h-5" aria-hidden/> },
    { name: "Retail", icon: <ChevronRight className="w-5 h-5" aria-hidden/> },
    { name: "Healthcare", icon: <ChevronRight className="w-5 h-5" aria-hidden/> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-600/20 via-fuchsia-600/10 to-cyan-500/20 blur-3xl" />
        <nav className="mx-auto w-full max-w-7xl px-6 py-6 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-600 grid place-items-center shadow-lg shadow-fuchsia-800/30">
              <span className="font-black">gB</span>
            </div>
            <span className="font-semibold tracking-tight">greyBLAK</span>
          </a>
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#solutions" className="hover:text-white">Solutions</a>
            <a href="#industries" className="hover:text-white">Industries</a>
            <a href="#about" className="hover:text-white">About</a>
            <a href="#contact" className="hover:text-white">Contact</a>
            <a href="#contact" className="inline-flex items-center gap-1 rounded-xl bg-white text-slate-900 px-3 py-1.5 font-medium shadow hover:translate-y-[-1px] transition">
              Book a Demo <ArrowRight className="w-4 h-4"/>
            </a>
          </div>
        </nav>

        <section id="home" className="mx-auto max-w-7xl px-6 pt-12 pb-24">
          <motion.h1
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.6}}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-white"
          >
            AI, Robotics & Automation
            <br/>
            <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
              Built for Real-World Impact
            </span>
          </motion.h1>
          <motion.p
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{delay: 0.1, duration: 0.6}}
            className="mt-5 max-w-2xl text-slate-300"
          >
            greyBLAK Technology Pvt. Ltd. delivers end-to-end intelligent automation — from edge devices
            to cloud orchestration — to help factories, labs, and smart spaces run safer and smarter.
          </motion.p>
          <div className="mt-8 flex flex-col sm:flex-row items-start gap-4">
            <a href="#solutions" className="inline-flex items-center gap-2 rounded-2xl bg-indigo-500 px-5 py-3 font-medium hover:bg-indigo-400 transition">
              Explore Solutions <ArrowRight className="w-4 h-4"/>
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-3 font-medium hover:bg-white/10 transition">
              Talk to Us
            </a>
          </div>
        </section>
      </header>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-16" id="features">
        <div className="grid md:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{ once: true }}
              transition={{duration: 0.4, delay: i * 0.05}}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
            >
              <div className="h-10 w-10 rounded-xl bg-white/10 grid place-items-center mb-3">
                {f.icon}
              </div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-slate-300">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Solutions */}
      <section className="mx-auto max-w-7xl px-6 py-16" id="solutions">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl md:text-3xl font-bold">Solutions</h2>
          <a href="#contact" className="text-sm text-indigo-300 hover:text-white">Request a custom solution →</a>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {solutions.map((s, i) => (
            <motion.div
              key={i}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{ once: true }}
              transition={{duration: 0.4, delay: i * 0.05}}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-5"
            >
              <div className="flex items-center gap-2 text-indigo-300">
                {s.icon}
                <h3 className="font-semibold text-white">{s.title}</h3>
              </div>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {s.points.map((p, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-300"></span>
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-7xl px-6 py-16" id="industries">
        <h2 className="text-2xl md:text-3xl font-bold">Industries</h2>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {industries.map((ind, i) => (
            <motion.div
              key={i}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{ once: true }}
              transition={{duration: 0.35, delay: i * 0.04}}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 flex items-center gap-2"
            >
              <span className="text-indigo-300">{ind.icon}</span>
              <span className="font-medium">{ind.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-7xl px-6 py-16" id="about">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">About greyBLAK</h2>
            <p className="mt-4 text-slate-300">
              We are an India-based startup building practical AI and robotics solutions.
              Our team blends edge computing, embedded systems, and cloud platforms to
              deliver measurable business outcomes.
            </p>
            <ul className="mt-6 space-y-2 text-slate-300 text-sm">
              <li className="flex gap-2 items-center"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300"/> ROS 2 & Gazebo simulation to production deployment</li>
              <li className="flex gap-2 items-center"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300"/> ESP32/MCU firmware, sensors, and motor control</li>
              <li className="flex gap-2 items-center"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300"/> MLOps & monitoring for fleets at scale</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-semibold">Tech Stack Highlights</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-300">
              <div className="rounded-xl bg-white/5 p-3">NVIDIA Jetson</div>
              <div className="rounded-xl bg-white/5 p-3">ESP32 / MicroPython</div>
              <div className="rounded-xl bg-white/5 p-3">ROS 2 Humble</div>
              <div className="rounded-xl bg-white/5 p-3">OpenCV / YOLO</div>
              <div className="rounded-xl bg-white/5 p-3">MQTT / OPC-UA</div>
              <div className="rounded-xl bg-white/5 p-3">Next.js / Node.js</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-indigo-500/20 via-fuchsia-500/20 to-cyan-500/20 p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h3 className="text-xl md:text-2xl font-bold">Ready to automate your operations?</h3>
            <p className="text-slate-300 mt-1">Book a discovery call. We'll assess your use-case and propose a pilot in 2 weeks.</p>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl bg-white text-slate-900 px-5 py-3 font-medium shadow hover:translate-y-[-1px] transition">
            Book a Demo <ArrowRight className="w-4 h-4"/>
          </a>
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-7xl px-6 py-16" id="contact">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Contact</h2>
            <p className="mt-3 text-slate-300">Based in India • Serving global clients</p>
            <div className="mt-6 space-y-3 text-slate-300">
              <p className="flex items-center gap-2"><Mail className="w-4 h-4"/> contact@greyblak.com</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4"/> +91-XXXXXXXXXX</p>
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4"/> India</p>
            </div>
          </div>
          <form onSubmit={handleContactSubmit} className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm mb-1">Name</label>
                <input name="name" required placeholder="Your name" className="w-full rounded-xl bg-slate-900/60 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400" />
              </div>
              <div>
                <label className="block text-sm mb-1">Email</label>
                <input name="email" type="email" required placeholder="you@company.com" className="w-full rounded-xl bg-slate-900/60 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400" />
              </div>
              <div>
                <label className="block text-sm mb-1">Message</label>
                <textarea name="message" required rows={4} placeholder="Tell us about your project" className="w-full rounded-xl bg-slate-900/60 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-400" />
              </div>
              <button disabled={submitting} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-500 px-5 py-3 font-medium hover:bg-indigo-400 transition disabled:opacity-60">
                {submitting ? "Opening email…" : "Send"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-slate-400 grid md:grid-cols-4 gap-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-600 grid place-items-center">
                <span className="font-black text-xs">gB</span>
              </div>
              <span className="font-semibold text-slate-200">greyBLAK</span>
            </div>
            <p className="mt-3">© {new Date().getFullYear()} greyBLAK Technology Pvt. Ltd. All rights reserved.</p>
          </div>
          <div>
            <p className="font-medium text-slate-200 mb-2">Company</p>
            <ul className="space-y-1">
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#solutions" className="hover:text-white">Solutions</a></li>
              <li><a href="#industries" className="hover:text-white">Industries</a></li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-slate-200 mb-2">Resources</p>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-white">Blog (soon)</a></li>
              <li><a href="#" className="hover:text-white">Docs (soon)</a></li>
              <li><a href="#" className="hover:text-white">Case Studies (soon)</a></li>
            </ul>
          </div>
          <div>
            <p className="font-medium text-slate-200 mb-2">Legal</p>
            <ul className="space-y-1">
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
