'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    try {
      const response = await fetch('https://formspree.io/f/mnjqbgwj', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setFormStatus('idle'), 3000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 3000);
      }
    } catch (error) {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf5ff]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#faf5ff]/95 backdrop-blur-sm border-b border-purple-200/50">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-bold text-purple-800">Sillah Babar</div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-700 hover:text-purple-600 transition-colors">Home</a>
            <a href="#about" className="text-gray-700 hover:text-purple-600 transition-colors">About</a>
            <a href="#work" className="text-gray-700 hover:text-purple-600 transition-colors">Work</a>
            <a href="#contact" className="text-gray-700 hover:text-purple-600 transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="https://www.linkedin.com/in/sillah-babar/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-purple-600 transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a 
              href="https://github.com/Sillah-Babar" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-purple-600 transition-colors"
              aria-label="GitHub"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/>
              </svg>
            </a>
            <a 
              href="https://medium.com/@sillahbabar12" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-purple-600 transition-colors"
              aria-label="Medium"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z"/>
              </svg>
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Hello, I'm <span className="text-purple-600">Sillah</span>,<br />
              Machine Learning/Data Engineer<br />
              based in Oulu, Finland.
            </h1>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact"
                className="inline-block bg-purple-300 text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-purple-400 transition-colors text-center shadow-lg hover:shadow-xl"
              >
                Get in Touch
              </a>
              <a 
                href="/sillah_babar_Resume.pdf"
                download="Sillah-Babar-Resume.pdf"
                className="inline-block bg-purple-300 text-gray-900 px-8 py-3 rounded-full font-medium hover:bg-purple-400 transition-colors text-center shadow-lg hover:shadow-xl"
              >
                Download Resume
              </a>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative group">
              {/* Light purple light emission - perimeter outer glow */}
              <div 
                className="absolute w-80 h-80 md:w-96 md:h-96 rounded-full opacity-70 group-hover:opacity-90 transition-opacity duration-500"
                style={{
                  boxShadow: '0 0 40px 20px rgba(196, 181, 253, 0.6), 0 0 80px 40px rgba(167, 139, 250, 0.4)',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              ></div>
              
              {/* Light purple light emission - perimeter inner glow */}
              <div 
                className="absolute w-80 h-80 md:w-96 md:h-96 rounded-full opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  boxShadow: 'inset 0 0 30px 15px rgba(196, 181, 253, 0.5), 0 0 20px 10px rgba(167, 139, 250, 0.6)',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
              ></div>
              
              {/* Animated gradient border */}
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-400 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              
              {/* Outer glow ring */}
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 animate-spin-slow"></div>
              
              {/* Profile picture container - bigger size */}
              <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-purple-300/50 shadow-2xl transform transition-all duration-300 hover:scale-105 hover:rotate-3" style={{ boxShadow: '0 0 30px 10px rgba(196, 181, 253, 0.4), 0 0 60px 20px rgba(167, 139, 250, 0.3)' }}>
                <Image
                  src="/sillah.jpeg"
                  alt="Sillah Babar"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent"></div>
              </div>
              
              {/* Floating particles effect */}
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute top-4 left-4 w-2 h-2 bg-purple-400 rounded-full animate-bounce opacity-60" style={{ animationDelay: '0s', animationDuration: '2s' }}></div>
                <div className="absolute top-12 right-8 w-2 h-2 bg-pink-400 rounded-full animate-bounce opacity-60" style={{ animationDelay: '0.5s', animationDuration: '2.5s' }}></div>
                <div className="absolute bottom-8 left-8 w-2 h-2 bg-purple-300 rounded-full animate-bounce opacity-60" style={{ animationDelay: '1s', animationDuration: '2.2s' }}></div>
                <div className="absolute bottom-4 right-4 w-2 h-2 bg-pink-300 rounded-full animate-bounce opacity-60" style={{ animationDelay: '1.5s', animationDuration: '2.8s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-purple-50/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-bold text-purple-200 mb-12">about.</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                I'm a Machine Learning Engineer and Data Engineer with a passion for building scalable AI systems 
                and data pipelines. Currently pursuing my Masters in Computer Science and Engineering at the University 
                of Oulu, Finland, with an AI major. I specialize in deploying production-ready ML systems, building 
                data pipelines, and working with cloud technologies.
              </p>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-purple-800 mb-2">Education</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="font-medium text-gray-900">Masters in Computer Science and Engineering</p>
                      <p className="text-gray-600">University of Oulu, Finland | 2025 - present</p>
                      <p className="text-sm text-gray-500">AI Major</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Bachelor of Computer Science, CGPA-3.6</p>
                      <p className="text-gray-600">FAST NUCES | 2019 - 2023</p>
                      <p className="text-sm text-gray-500">Gold Medal, Rector's List (4.0 GPA), Dean's List</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-purple-800 mb-4">Experience</h3>
              <div className="space-y-6">
                <div>
                  <p className="font-medium text-gray-900">Machine Learning Engineer / Data Engineer</p>
                  <p className="text-gray-600">CIVIC IQ, Remote, USA | Jan 2025 – Present</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Deployed Kestra as a pipeline orchestrator on Kubernetes cluster, configuring fault-tolerant data extraction jobs 
                    on pre-emptible pods and integrating Pub/Sub for asynchronous messaging. Built scalable AI pipelines using embeddings 
                    for vendor and product recommendations based on customer profiles and structured tagging. Developed a ChatGPT deep 
                    search connector to identify RFP signals and relevant documents. Led development of internal tool to generate RFP 
                    signals and automate sales outreach, integrating seamlessly with HubSpot. Created AI-driven features for leads 
                    recommendation and targeting based on client metadata. Built data pipelines using GPT-4.1, Claude, and DeepSeek to 
                    extract structured data from spend reports. Fine-tuned LLMs for improved accuracy in purchase and domain-specific 
                    data extraction tasks. Integrated CI/CD workflows with Grafana dashboards for real-time monitoring and alerting. 
                    Developed a graph-based knowledge system using embeddings for semantic chatbot document retrieval. Designed data 
                    validation and sanity checks for LLM-based data extraction workflows. Handling processing and loading of tables 
                    reaching up to 148M+ rows of structured data and creating sync pipelines for them.
                  </p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Machine Learning Engineer</p>
                  <p className="text-gray-600">Maanz AI, Islamabad | July 2023 - Jan 2025</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Worked extensively with Audi AG, Cariad, and AAI on self-driving car models, extracting data 
                    and creating KPIs in C++ for model evaluation. Maintained post-processing pipelines in Python for lidar-based 
                    calculations including interpolations, distance and angle estimations. Led cloud migration to AWS by setting up 
                    Kubernetes clusters, Job DSLs, seed jobs, and Jenkins for 120 Scala and C++ pipelines.
                  </p>
                </div>
                <div>
                  <p className="font-medium text-gray-900">AI Software Developer</p>
                  <p className="text-gray-600">Hais.ai, Switzerland (Remote) | Jan 2024 - May 2024</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Deployed chatbots using FastAPI, created RAG systems for banking and medical device 
                    regulatory compliance, and integrated MLOps practices.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-bold text-purple-200 mb-12">skills.</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-purple-800 mb-4">Technical Skills</h3>
              <p className="text-gray-700">
                Python, Java, C++/C, MySQL, OpenCV, AWS, GCP, Azure, PostgreSQL, BigQuery, 
                Kubernetes, Jenkins, Docker, Langchain, RAG, FastAPI, Flask
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-purple-800 mb-4">Soft Skills</h3>
              <p className="text-gray-700">
                Team Player, Strong Oral and Written Communication, Attention to Detail, 
                Optimistic, Leadership
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-purple-800 mb-4">Other Skills</h3>
              <p className="text-gray-700">
                Trello, Git, Prolog, MATLAB, Academic Writing, Traditional and Digital Art
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Work/Projects Section */}
      <section id="work" className="py-20 px-6 bg-purple-50/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-bold text-purple-200 mb-12">work.</h2>
          <p className="text-gray-700 text-lg mb-12 max-w-3xl">
            Here are some of my notable projects and work experiences in machine learning, 
            data engineering, and AI systems.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-purple-100 to-purple-300 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">📊</span>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Lip Reading Application in Urdu</h3>
              <p className="text-gray-600 mb-4">
                Developed sentence and word-level models for Urdu lip reading to aid hearing-impaired people. 
                Collected dataset of 20 speakers with 108 sentences each, achieving 63% accuracy on unseen speakers.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Python</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Deep Learning</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Computer Vision</span>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-purple-100 to-purple-300 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">🛡️</span>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Malware Classification using N-gram</h3>
              <p className="text-gray-600 mb-4">
                Used N-grams on malware byte code to extract features for training. Selected best features 
                using SelectKBest and tried various models to achieve accurate malware classification results.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Machine Learning</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Feature Engineering</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Python</span>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-purple-100 to-purple-300 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">🤖</span>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">AI Pipeline Orchestration</h3>
              <p className="text-gray-600 mb-4">
                Deployed Kestra as pipeline orchestrator on Kubernetes cluster, built scalable AI pipelines 
                using embeddings for vendor recommendations, and integrated Pub/Sub for asynchronous messaging.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Kubernetes</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">GCP</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">AI/ML</span>
              </div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-purple-100 to-purple-300 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-4xl">💬</span>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">RAG-based Chatbots</h3>
              <p className="text-gray-600 mb-4">
                Created chatbots for banking sector and medical device regulatory compliance using Langchain, 
                RAG, and deployed using FastAPI to Cloud Run and VMs.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">RAG</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">FastAPI</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">Langchain</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-bold text-purple-200 mb-12">contact.</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-700 text-lg mb-8">
                Feel free to reach out if you'd like to collaborate, discuss opportunities, 
                or just want to connect!
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-purple-600 font-semibold">Email:</span>
                  <a href="mailto:sillahbabar12@gmail.com" className="text-gray-700 hover:text-purple-600">
                    sillahbabar12@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-600 font-semibold">LinkedIn:</span>
                  <a 
                    href="https://www.linkedin.com/in/sillah-babar/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-purple-600"
                  >
                    linkedin.com/in/sillah-babar
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-600 font-semibold">GitHub:</span>
                  <a 
                    href="https://github.com/Sillah-Babar" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-purple-600"
                  >
                    github.com/Sillah-Babar
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-600 font-semibold">Medium:</span>
                  <a 
                    href="https://medium.com/@sillahbabar12" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-purple-600"
                  >
                    medium.com/@sillahbabar12
                  </a>
                </div>
              </div>
            </div>
            <div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <button
                  type="submit"
                  disabled={formStatus === 'sending'}
                  className="w-full bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {formStatus === 'sending' && 'Sending...'}
                  {formStatus === 'success' && 'Message Sent!'}
                  {formStatus === 'error' && 'Error - Try Again'}
                  {formStatus === 'idle' && 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-purple-50/50 border-t border-purple-200/50">
        <div className="max-w-7xl mx-auto text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} Sillah Babar. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
