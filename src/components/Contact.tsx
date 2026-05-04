import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Code2, Heart } from 'lucide-react';

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formElement = e.currentTarget;
    const formDataToSend = new FormData(formElement);

    try {
      const response = await fetch('https://formspree.io/f/mykoebpl', {
        method: 'POST',
        body: formDataToSend,
        headers: {
          'Accept': 'application/json',
        },
      });

      if (response.ok) {
        setSubmitMessage('✓ Thank you for your message! I will get back to you soon.');
        formElement.reset();
        setTimeout(() => setSubmitMessage(''), 5000);
      } else {
        setSubmitMessage('✗ Something went wrong. Please try again.');
      }
    } catch {
      setSubmitMessage('✗ Error sending message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            Let's collaborate on your next project! I'm always open to discussing new opportunities and ideas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8 animate-fade-in">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Let's Talk</h3>
              <p className="text-gray-300 leading-relaxed mb-8">
                I'm currently seeking <span className="text-cyan-400 font-semibold">internship and entry-level opportunities</span> where I can apply my skills in AI/ML and full-stack development. Feel free to reach out for collaborations, projects, or just to say hi!
              </p>
            </div>

            <div className="space-y-6">
              <div className="group flex items-start gap-4 p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/30 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email</h4>
                  <a href="mailto:saidurgamangena@gmail.com" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                    saidurgamangena@gmail.com
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-4 p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl border border-blue-500/30 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Phone</h4>
                  <a href="tel:+917893375023" className="text-blue-400 hover:text-blue-300 transition-colors">
                    +91 7893375023
                  </a>
                </div>
              </div>

              <div className="group flex items-start gap-4 p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/30 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Location</h4>
                  <p className="text-purple-400">Iragavaram, Andhra Pradesh, India</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Connect with me</h4>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/durga-mangena1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open LinkedIn profile"
                  aria-label="Open LinkedIn profile"
                  className="group p-4 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl border border-cyan-500/30 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
                >
                  <Linkedin className="w-6 h-6 text-cyan-400 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://github.com/saimangena20"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open GitHub profile"
                  aria-label="Open GitHub profile"
                  className="group p-4 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl border border-blue-500/30 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
                >
                  <Github className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://www.codechef.com/users/saimangena3"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open CodeChef profile"
                  aria-label="Open CodeChef profile"
                  className="group p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-500/30 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
                >
                  <Code2 className="w-6 h-6 text-purple-400 group-hover:scale-110 transition-transform" />
                </a>
                <a
                  href="https://leetcode.com/u/sai_durga_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Open LeetCode profile"
                  aria-label="Open LeetCode profile"
                  className="group p-4 bg-gradient-to-br from-pink-500/10 to-cyan-500/10 rounded-xl border border-pink-500/30 hover:border-pink-500 hover:shadow-lg hover:shadow-pink-500/20 transition-all duration-300"
                >
                  <Code2 className="w-6 h-6 text-pink-400 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          <div className="animate-fade-in delay-300">
            <form onSubmit={handleSubmit} className="p-8 bg-gradient-to-br from-white/5 to-white/0 rounded-2xl border border-cyan-500/30 backdrop-blur-sm space-y-6">
              <div>
                <label htmlFor="name" className="block text-white font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-white font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                  placeholder="Project Inquiry"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-white font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/5 border border-cyan-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              {submitMessage && (
                <div className={`p-4 rounded-lg text-center font-medium ${
                  submitMessage.startsWith('✓') 
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                    : 'bg-red-500/20 text-red-400 border border-red-500/30'
                }`}>
                  {submitMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        <footer className="mt-20 pt-12 border-t border-cyan-500/20">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-gray-400">
              <span>Built with</span>
              <Heart className="w-5 h-5 text-pink-500 fill-pink-500 animate-pulse" />
              <span>by Sai Mangena</span>
            </div>
            <p className="text-gray-500 text-sm">
              © 2026 Sai Mangena. All rights reserved.
            </p>
            <p className="text-cyan-400 text-sm font-medium">
              AI Full-Stack Developer | AIML Enthusiast | Vibe Coder
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default Contact;
