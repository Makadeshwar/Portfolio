import { useState } from "react";
import { Menu, X } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useRef } from "react";
import { Linkedin, Instagram } from "lucide-react";
import ProfileCard from "./ProfileCard";
import MatrixRain from "./MatrixRain";
import ParticleBackground from "./ParticleBackground";
import Terminal from "./Terminal";
import { TypeAnimation } from "react-type-animation";

function SkillCard({ title, children }) {
  return (
    <div className="bg-white/5 border border-cyan-400/20 p-6 rounded-xl backdrop-blur-lg hover:scale-105 transition">
      <h3 className="text-xl text-cyan-400 mb-3">{title}</h3>
      <p className="text-gray-400">{children}</p>
    </div>
  );
}
function Bubble({ title, color, children }) {

  const colors = {
    cyan: "border-cyan-400/30 text-cyan-400 shadow-[0_0_40px_rgba(0,255,255,0.3)]",
    purple: "border-purple-400/30 text-purple-400 shadow-[0_0_40px_rgba(168,85,247,0.3)]",
    green: "border-green-400/30 text-green-400 shadow-[0_0_40px_rgba(34,197,94,0.3)]",
  };

  return (
    <div className={`w-56 h-56 rounded-full bg-white/5 backdrop-blur-xl border flex flex-col items-center justify-center text-center p-6 hover:scale-110 transition ${colors[color]}`}>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{children}</p>
    </div>
  );
}


export default function App() {
const [menuOpen, setMenuOpen] = useState(false);

  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_1vku926",
        "template_z09frji",
        form.current,
        "2kRP4hv4FuycRovjw"
      )
      .then(
        () => {
          alert("Message Sent Successfully 🚀");
          form.current.reset();
        },
        (error) => {
          console.error(error);
          alert("Failed to send message ❌");
        }
      );
  };

  return (
    <div className="font-sans text-white">

      {/* BACKGROUNDS */}
      <MatrixRain />
      <ParticleBackground />

      {/* NAVBAR */}
     <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/10">

  <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

    {/* LOGO */}
    <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent tracking-wider">
      Makadeshwar
    </h1>

    {/* DESKTOP NAV */}
    <div className="hidden md:flex space-x-10 text-gray-300 font-medium">
      {["about","skills","projects","certifications","contact"].map((item) => (
        <a
          key={item}
          href={`#${item}`}
          className="relative group"
        >
          <span className="capitalize group-hover:text-cyan-400 transition">
            {item}
          </span>
          <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-300 group-hover:w-full"></span>
        </a>
      ))}
    </div>

    {/* MOBILE BUTTON */}
    <div className="md:hidden">
      <button onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>
    </div>

  </div>

  {/* MOBILE MENU */}
  {menuOpen && (
    <div className="md:hidden bg-black/90 backdrop-blur-xl px-6 py-6 space-y-6 text-center text-gray-300 animate-fadeIn">
      {["about","skills","projects","certifications","contact"].map((item) => (
        <a
          key={item}
          href={`#${item}`}
          onClick={() => setMenuOpen(false)}
          className="block text-lg hover:text-cyan-400 transition"
        >
          {item}
        </a>
      ))}
    </div>
  )}

</nav>



      {/* HERO */}
      <section className="min-h-screen flex items-center px-12">

        <div className="grid md:grid-cols-2 gap-12 w-full">

          {/* LEFT SIDE */}
          <div>

            <div className="mb-6 inline-block px-4 py-2 border border-cyan-400/40 rounded-full text-cyan-400">
              Available for opportunities
            </div>

            <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Maharshi Barot
            </h1>

            <h2 className="text-2xl text-gray-300 mt-4">
              Cybersecurity Analyst
            </h2>

            <TypeAnimation
              sequence={[
                "Vulnerability Hunter",
                2000,
                "Penetration Tester",
                2000,
                "Security Researcher",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
              className="text-lg text-gray-400 mt-4"
            />

            <p className="text-gray-400 mt-4">
              Surat, Gujarat → Boston, MA
            </p>

            <div className="flex gap-4 mt-8">
              <a
                href="#projects"
                className="px-6 py-3 bg-cyan-400 text-black rounded-lg hover:scale-105 transition"
              >
                View My Work
              </a>

              <a
                href="https://drive.google.com/file/d/1H3CVUJWkWtGIqH9KqO70A4Uk6aKQfbJs/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-cyan-400 text-cyan-400 rounded-lg hover:bg-cyan-400 hover:text-black transition"
              >
                View Resume
              </a>
            </div>

          </div>

          {/* RIGHT SIDE — PROFILE CARD */}
          <div className="flex justify-center items-center">
            <ProfileCard />
          </div>

        </div>

      </section>

      {/* TERMINAL */}
      <section className="py-24 text-center">
        <h2 className="text-4xl text-cyan-400 mb-8">
          Security Console
        </h2>
        <Terminal />
      </section>

      {/* ABOUT */}
      {/* ABOUT */}
<section id="about" className="py-32 px-12 relative">

  <div className="grid md:grid-cols-2 gap-20 items-center">

    {/* LEFT SIDE — IDENTITY */}
    <div>

      <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
        Offensive Mindset.
        <br /> Defensive Execution.
      </h2>

      <p className="text-gray-400 text-lg leading-relaxed mb-6">
        I approach systems the way attackers do — thinking in attack paths,
        privilege escalation, and real-world exploitation.
        Then I strengthen them before real threats can.
      </p>

      <p className="text-gray-500 text-base">
        Specialized in Web VAPT, network assessment, OSINT investigations,
        and vulnerability research with a strong focus on practical security.
      </p>

    </div>

    {/* RIGHT SIDE — GLASS PANELS */}
    <div className="space-y-6">

      <div className="bg-white/5 border border-cyan-400/20 p-6 rounded-xl backdrop-blur-lg hover:scale-105 transition">
        <h3 className="text-cyan-400 text-xl mb-2">⚡ Core Focus</h3>
        <p className="text-gray-400">
          Web VAPT • Network Security • Ethical Hacking • OSINT
        </p>
      </div>

      <div className="bg-white/5 border border-cyan-400/20 p-6 rounded-xl backdrop-blur-lg hover:scale-105 transition">
        <h3 className="text-cyan-400 text-xl mb-2">🧠 Security Philosophy</h3>
        <p className="text-gray-400">
          Break. Analyze. Reinforce. Repeat.
        </p>
      </div>

      <div className="bg-white/5 border border-cyan-400/20 p-6 rounded-xl backdrop-blur-lg hover:scale-105 transition">
        <h3 className="text-cyan-400 text-xl mb-2">🎯 Mission</h3>
        <p className="text-gray-400">
          Strengthen digital infrastructures before adversaries exploit them.
        </p>
      </div>

    </div>

  </div>

  {/* STATS SECTION */}
  <div className="grid md:grid-cols-4 gap-8 mt-20 text-center">

    <div>
      <h3 className="text-4xl text-cyan-400 font-bold">10+</h3>
      <p className="text-gray-500 mt-2">Security Projects</p>
    </div>

    <div>
      <h3 className="text-4xl text-cyan-400 font-bold">20+</h3>
      <p className="text-gray-500 mt-2">Tools Mastered</p>
    </div>

    <div>
      <h3 className="text-4xl text-cyan-400 font-bold">3</h3>
      <p className="text-gray-500 mt-2">Certifications</p>
    </div>

    <div>
      <h3 className="text-4xl text-cyan-400 font-bold">50+</h3>
      <p className="text-gray-500 mt-2">Labs & Test Environments</p>
    </div>

  </div>

</section>


      {/* SKILLS */}
     {/* SKILLS */}
<section id="skills" className="py-32 px-12">

  <h2 className="text-5xl text-center font-bold mb-20 bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
    Technical Expertise
  </h2>

  {/* CORE SECURITY */}
  <div className="mb-20">
    <h3 className="text-2xl text-cyan-400 mb-8">Core Security</h3>

    <div className="grid md:grid-cols-2 gap-8">

      {[
        { name: "Web VAPT", level: "Expert", width: "90%" },
        { name: "Network Security", level: "Advanced", width: "80%" },
        { name: "OSINT", level: "Expert", width: "85%" },
        { name: "Mobile VAPT", level: "Beginner", width: "40%" },
      ].map((skill, index) => (
        <div key={index}>
          <div className="flex justify-between mb-2">
            <span className="text-cyan-400">{skill.name}</span>
            <span className="text-sm text-gray-400">{skill.level}</span>
          </div>

          <div className="w-full bg-white/10 h-3 rounded-full">
            <div
              className="bg-gradient-to-r from-purple-500 to-cyan-400 h-3 rounded-full transition-all duration-1000"
              style={{ width: skill.width }}
            ></div>
          </div>
        </div>
      ))}

    </div>
  </div>

  {/* PROGRAMMING & WEB */}
  <div className="mb-20">
    <h3 className="text-2xl text-cyan-400 mb-8">Programming & Web</h3>

    <div className="grid md:grid-cols-3 gap-6">

      {[
        "C", "C++", "Python", "Java",
        "HTML", "CSS", "JavaScript",
        "React", "Bootstrap"
      ].map((skill, index) => (
        <div
          key={index}
          className="bg-white/5 border border-cyan-400/20 rounded-xl p-4 text-center hover:shadow-[0_0_25px_rgba(0,255,255,0.3)] transition"
        >
          <span className="text-gray-300">{skill}</span>
        </div>
      ))}

    </div>
  </div>

  {/* TOOLS */}
  <div className="mb-20">
    <h3 className="text-2xl text-cyan-400 mb-8">Tools & Platforms</h3>

    <div className="grid md:grid-cols-4 gap-6">

      {[
        "Wireshark", "Nmap", "Metasploit", "Burp Suite",
        "Nessus", "OWASP ZAP", "Aircrack-ng",
        "John The Ripper", "Subfinder",
        "Gobuster", "Splunk", "Azure"
      ].map((tool, index) => (
        <div
          key={index}
          className="bg-white/5 border border-cyan-400/20 rounded-xl p-4 text-center hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,255,255,0.3)] transition"
        >
          <span className="text-gray-300">{tool}</span>
        </div>
      ))}

    </div>
  </div>

  {/* OPERATING SYSTEMS */}
  <div className="mb-20">
    <h3 className="text-2xl text-cyan-400 mb-8">Operating Systems</h3>

    <div className="flex flex-wrap gap-4">
      {[
        "Windows", "Ubuntu", "Kali Linux",
        "Parrot OS", "Arch Linux", "macOS"
      ].map((os, index) => (
        <span
          key={index}
          className="px-4 py-2 bg-cyan-400/20 text-cyan-400 rounded-full text-sm"
        >
          {os}
        </span>
      ))}
    </div>
  </div>

  {/* SOFT SKILLS */}
  <div>
    <h3 className="text-2xl text-cyan-400 mb-8">Soft Skills</h3>

    <div className="grid md:grid-cols-3 gap-6">

      {[
        "Leadership",
        "Communication",
        "Public Speaking",
        "Event Management",
        "Analytical Thinking",
        "Adaptability"
      ].map((skill, index) => (
        <div
          key={index}
          className="bg-white/5 border border-cyan-400/20 rounded-xl p-4 text-center hover:shadow-[0_0_25px_rgba(0,255,255,0.3)] transition"
        >
          <span className="text-gray-300">{skill}</span>
        </div>
      ))}

    </div>
  </div>

</section>

      {/* PROJECTS */}
<section id="projects" className="py-32 px-12">

  <h2 className="text-5xl text-center font-bold mb-16 bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
    Security Projects
  </h2>

  <div className="grid md:grid-cols-2 gap-10">

    {[
      {
        title: "WiFi Deauth & Evil Twin Attacker",
        level: "High Risk Simulation",
        levelColor: "bg-red-500/20 text-red-400",
        desc: "ESP8266-based simulation of Evil Twin & Deauthentication attacks to demonstrate WPA/WPA2 weaknesses.",
        tags: ["ESP8266", "WiFi Security", "Network Exploitation"]
      },
      {
        title: "Makados",
        level: "Stress Testing",
        levelColor: "bg-yellow-500/20 text-yellow-400",
        desc: "Tool to analyze load balancers and detect DoS/DDoS & Slowloris vulnerabilities.",
        tags: ["Python", "Load Testing", "Web Security"]
      },
      {
        title: "Canteen Management System",
        level: "Full Stack",
        levelColor: "bg-blue-500/20 text-blue-400",
        desc: "Automated order management, billing & inventory tracking system.",
        tags: ["Java", "Database", "Management System"]
      },
      {
        title: "Retail Billing System",
        level: "Business Automation",
        levelColor: "bg-green-500/20 text-green-400",
        desc: "Retail checkout + inventory management system improving efficiency & reporting.",
        tags: ["Billing", "Inventory", "Automation"]
      },
      {
        title: "Mental Health Management System",
        level: "Social Impact",
        levelColor: "bg-purple-500/20 text-purple-400",
        desc: "Platform providing mental health support, self-assessment tools & professional access.",
        tags: ["Web App", "Support Platform", "User Feedback"]
      }
    ].map((project, index) => (
      <div
        key={index}
        className="group relative bg-white/5 border border-cyan-400/20 rounded-2xl p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(0,255,255,0.3)]"
      >

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl text-cyan-400 font-semibold">
            {project.title}
          </h3>
          <span className={`text-xs px-3 py-1 rounded-full ${project.levelColor}`}>
            {project.level}
          </span>
        </div>

        {/* Description */}
        <p className="text-gray-400 mb-6">
          {project.desc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs bg-cyan-400/20 text-cyan-400 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-cyan-400 text-black rounded-lg text-sm hover:scale-105 transition">
            View Code
          </button>
          <button className="px-4 py-2 border border-cyan-400 text-cyan-400 rounded-lg text-sm hover:bg-cyan-400 hover:text-black transition">
            Details
          </button>
        </div>

      </div>
    ))}

  </div>

</section>


      {/* CERTIFICATIONS */}
     {/* CERTIFICATIONS */}
<section id="certifications" className="py-32 relative">

  <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
    Certifications
  </h2>

  {/* DESKTOP FLOATING BUBBLES */}
  <div className="hidden md:flex relative h-[400px] items-center justify-center">

    {/* Bubble 1 */}
    <div className="absolute left-1/4 animate-floatSlow">
      <Bubble title="CCP" color="cyan">
        Certified Cybersecurity Practitioner
      </Bubble>
    </div>

    {/* Bubble 2 */}
    <div className="absolute animate-floatMedium">
      <Bubble title="CVP" color="purple">
        Certified VAPT Practitioner
      </Bubble>
    </div>

    {/* Bubble 3 */}
    <div className="absolute right-1/4 animate-floatFast">
      <Bubble title="CEH" color="green">
        Certified Ethical Hacker
      </Bubble>
    </div>

  </div>

  {/* MOBILE STACKED VERSION */}
  <div className="md:hidden space-y-8 px-8">

    <Bubble title="CCP" color="cyan">
      Certified Cybersecurity Practitioner
    </Bubble>

    <Bubble title="CVP" color="purple">
      Certified VAPT Practitioner
    </Bubble>

    <Bubble title="CEH" color="green">
      Certified Ethical Hacker
    </Bubble>

  </div>

</section>



      {/* CONTACT */}
      {/* CONTACT */}
<section id="contact" className="py-32 px-12">

  <h2 className="text-5xl text-center font-bold mb-16 bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
    Get In Touch
  </h2>

  <div className="grid md:grid-cols-2 gap-16">

    {/* CONTACT FORM */}
    <form
      ref={form}
      onSubmit={sendEmail}
      className="bg-white/5 border border-cyan-400/20 rounded-2xl p-10 backdrop-blur-xl space-y-6"
    >

      <input
        type="text"
        name="user_name"
        placeholder="Your Name"
        required
        className="w-full bg-black/40 border border-white/10 p-4 rounded-lg text-white focus:outline-none focus:border-cyan-400"
      />

      <input
        type="email"
        name="user_email"
        placeholder="Your Email"
        required
        className="w-full bg-black/40 border border-white/10 p-4 rounded-lg text-white focus:outline-none focus:border-cyan-400"
      />

      <textarea
        name="message"
        rows="5"
        placeholder="Your Message"
        required
        className="w-full bg-black/40 border border-white/10 p-4 rounded-lg text-white focus:outline-none focus:border-cyan-400"
      ></textarea>

      <button
        type="submit"
        className="w-full py-3 bg-cyan-400 text-black font-semibold rounded-lg hover:scale-105 transition"
      >
        Send Message
      </button>

    </form>

    {/* SOCIAL LINKS */}
    <div className="flex flex-col justify-center items-center space-y-8">

      <a
        href="https://www.linkedin.com/in/barot-maharshi"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 text-cyan-400 hover:scale-110 transition"
      >
        <Linkedin size={40} />
        <span className="text-lg">LinkedIn</span>
      </a>

      <a
        href="https://www.instagram.com/makadeshwar"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 text-pink-400 hover:scale-110 transition"
      >
        <Instagram size={40} />
        <span className="text-lg">Instagram</span>
      </a>

      <p className="text-gray-400 mt-6 text-center">
        Or email directly:
        <br />
        <span className="text-cyan-400">
          maharshibarot17@proton.me
        </span>
      </p>

    </div>

  </div>

</section>


      {/* FOOTER */}
      <footer className="py-12 text-center text-gray-500">
        <p>© 2024 Maharshi Barot. All rights reserved.</p>
      </footer>

    </div>
  );
}
