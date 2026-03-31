import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import profileImg from "./assets/pic.jpeg";   // Profile image import

const skills = [
  { name: "Python", level: 85, color: "from-purple-500 to-violet-500" },
  { name: "HTML/CSS", level: 75, color: "from-cyan-500 to-blue-500" },
  { name: "Machine Learning", level: 70, color: "from-blue-500 to-indigo-500" },
  { name: "Django & Flask", level: 80, color: "from-green-500 to-emerald-500" },
];

const projects = [
  {
    title: "Boutique Management System",
    desc: "E-commerce platform with AI recommendations.",
    tech: ["Python", "Django", "HTML/CSS", "SQLite"],
    year: "2026",
    emoji: "🛍️",
  },
  {
    title: "Numpy Calculator",
    desc: "Real-time numerical computation tool.",
    tech: ["Python", "NumPy"],
    year: "2026",
    emoji: "🔢",
  },
  {
    title: "DeepSeek Clone",
    desc: "AI Chatbot for personalized search.",
    tech: ["Python", "OpenAI"],
    year: "2026",
    emoji: "🤖",
  },
];

// Charlie Response Function
const getCharlieResponse = (message) => {
  const lowerMsg = message.toLowerCase().trim();

  if (lowerMsg.includes("hi") || lowerMsg.includes("hello") || lowerMsg.includes("hey")) 
    return "Hello! How can I help you with Abuhuraira's portfolio?";

  if (lowerMsg.includes("skill") || lowerMsg.includes("good at"))
    return "Abuhuraira is skilled in Python (85%), Machine Learning, Django & Flask, and web development.";

  if (lowerMsg.includes("project"))
    return "He has created Boutique Management System, Numpy Calculator, and DeepSeek AI Clone.";

  if (lowerMsg.includes("from") || lowerMsg.includes("location"))
    return "Abuhuraira is from Gujranwala, Punjab, Pakistan.";

  if (lowerMsg.includes("email") || lowerMsg.includes("contact"))
    return "You can reach him at ahsheikh274@email.com.";

  return "Great question! Feel free to ask about his skills or projects.";
};

const App = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [typedText, setTypedText] = useState("");
  const fullText = "Self-taught Python & AI Developer";

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "charlie", text: "Hello! How can I assist you today?" }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const chatEndRef = useRef(null);

  // Typing Animation
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // Section Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: 0.6 }
    );
    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Auto Scroll Chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = () => {
    if (!inputMessage.trim()) return;
    setMessages(prev => [...prev, { sender: "user", text: inputMessage }]);

    setTimeout(() => {
      const reply = getCharlieResponse(inputMessage);
      setMessages(prev => [...prev, { sender: "charlie", text: reply }]);
    }, 700);

    setInputMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="bg-gray-950 text-white min-h-screen font-sans">

      {/* ==================== NAVBAR ==================== */}
      <nav className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-md z-50 border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollTo("home")}
            className="text-xl font-bold cursor-pointer"
          >
            ABUHURAIRA AZEEM
          </motion.div>

          <div className="flex gap-6 text-sm">
            {["home", "about", "skills", "projects", "contact"].map((sec) => (
              <motion.button
                key={sec}
                whileHover={{ color: "#c026d3" }}
                onClick={() => scrollTo(sec)}
                className={`capitalize transition-colors ${
                  activeSection === sec ? "text-purple-400 font-medium" : ""
                }`}
              >
                {sec}
              </motion.button>
            ))}
          </div>
        </div>
      </nav>

      {/* ==================== HERO SECTION - Image on LEFT (Smaller Size) ==================== */}
      <section id="home" className="min-h-screen flex items-center pt-16">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          
          {/* Profile Image - Left Side + Smaller Size */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }} 
            animate={{ opacity: 1, x: 0 }}
            className="flex justify-center md:justify-start"
          >
            <div className="relative">
              <div className="absolute -inset-8 bg-gradient-to-br from-white-600 to-cyan-700 rounded-3xl blur-2x2 opacity-40" />
              <img
                src={profileImg}
                alt="Abuhuraira Azeem"
                className="w-80 h-80 md:w-[420x] md:h-[420x] rounded-3xl object-cover shadow-xl border-4 border-purple-500/30"
              />
            </div>
          </motion.div>

          {/* Text Content - Right Side */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }} 
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center md:text-left space-y-5"
          >
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">ABUHURAIRA AZEEM</span>
            </h1>
            
            <div className="h-12">
              <p className="text-2xl text-gray-300">
                {typedText}
                <span className="animate-pulse text-purple-400">|</span>
              </p>
            </div>

            <p className="text-base md:text-lg text-gray-400 max-w-md mx-auto md:mx-0">
              Passionate self-taught developer from Punjab creating intelligent web apps and AI solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
              <motion.button 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                onClick={() => scrollTo("projects")}
                className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-violet-600 rounded-2xl font-semibold text-base"
              >
                View Projects 🚀
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05 }} 
                whileTap={{ scale: 0.95 }} 
                onClick={() => scrollTo("contact")}
                className="px-8 py-3.5 border-2 border-purple-400 hover:bg-purple-500/10 rounded-2xl font-semibold text-base"
              >
                Contact Me
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================== ABOUT SECTION ==================== */}
      <section id="about" className="py-20 bg-gray-900">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-6">About Me</h2>
          <p className="text-gray-300 text-base leading-relaxed">
            I'm a self-taught developer from Gujranwala, Punjab, Pakistan. 
            I love building clean, scalable web applications and AI-powered solutions using Python.
          </p>
        </div>
      </section>

      {/* ==================== SKILLS SECTION ==================== */}
      <section id="skills" className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">Skills</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-900 p-6 rounded-2xl"
              >
                <div className="flex justify-between mb-3 text-base">
                  <span>{skill.name}</span>
                  <span className="text-purple-400 font-medium">{skill.level}%</span>
                </div>
                <div className="h-2.5 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.4 }}
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROJECTS SECTION ==================== */}
      <section id="projects" className="py-20 bg-gray-900">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">Projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-800 p-6 rounded-2xl hover:bg-gray-700 transition-all"
              >
                <div className="text-5xl mb-5">{project.emoji}</div>
                <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-5 line-clamp-3">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="text-xs bg-gray-700 px-3 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="text-xs text-gray-500">{project.year}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CONTACT SECTION ==================== */}
      <section id="contact" className="py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-8">Contact Me</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 text-base">
              <p>📧 Email: <span className="text-purple-400">ahsheikh274@email.com</span></p>
              <p>📱 Phone: <span className="text-purple-400">+92 300 0000000</span></p>
              <p>📍 Location: <span className="text-purple-400">Gujranwala, Punjab, Pakistan</span></p>
            </div>

            <form className="bg-gray-900 p-8 rounded-2xl space-y-5">
              <input type="text" placeholder="Your Name" className="w-full p-4 bg-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500" />
              <input type="email" placeholder="Your Email" className="w-full p-4 bg-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500" />
              <textarea rows="5" placeholder="Your Message" className="w-full p-4 bg-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-y"></textarea>
              <button type="submit" className="w-full py-4 bg-purple-600 hover:bg-purple-500 rounded-xl font-medium transition">
                Send Message 🚀
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="py-8 text-center text-gray-500 text-sm border-t border-gray-800">
        © 2026 Abuhuraira Azeem • Made with ❤️ in Pakistan
      </footer>

      {/* ==================== CHAT WIDGET ==================== */}
      <div className="fixed bottom-6 right-6 z-[100]">
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-2xl text-3xl hover:shadow-purple-500/70 transition-all"
          title="Chat with Assistant"
        >
          💬✨
        </motion.button>

        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              className="absolute bottom-20 right-0 w-96 bg-gray-900 border border-purple-500/30 rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="bg-gray-800 p-4 flex items-center gap-3 border-b border-gray-700 rounded-t-3xl">
                <div className="w-11 h-11 bg-purple-600 rounded-full flex items-center justify-center text-2xl">💬</div>
                <div>
                  <p className="font-semibold">Portfolio Assistant</p>
                  <p className="text-xs text-green-400">● Online</p>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="ml-auto text-xl text-gray-400 hover:text-white">✕</button>
              </div>

              <div className="h-96 p-5 overflow-y-auto bg-gray-950 space-y-4">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm ${
                      msg.sender === "user" ? "bg-purple-600 text-white" : "bg-gray-800 text-gray-200"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              <div className="p-4 border-t border-gray-700 bg-gray-900">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask anything..."
                    className="flex-1 bg-gray-800 border border-gray-700 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:border-purple-500"
                  />
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={sendMessage}
                    className="bg-purple-600 hover:bg-purple-500 px-6 rounded-2xl font-medium"
                  >
                    Send
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;