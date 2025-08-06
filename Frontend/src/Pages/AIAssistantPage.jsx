import React, { useState, useRef, useEffect } from 'react';

const exampleActivities = [
//   'Suggesting relevant opportunities',
//   'Answering user questions',
//   'Providing data insights',
//   'Assisting with registration and login',
//   'Guiding users to resources',
];

// Simulate smarter AI responses
const getAIResponse = (input) => {
  const lower = input.toLowerCase();
  if (lower.includes('opportuni')) return 'Here are some opportunities you might like: Grant Funding, Hackathons, Job Openings.';
  if (lower.includes('register')) return 'To register, click the Register link in the menu and fill out the form.';
  if (lower.includes('contact')) return 'You can contact us at support@peoplefirst.com or use the contact form.';
  if (lower.includes('data')) return 'We provide access to public datasets and APIs. Visit the Data section for more.';
  if (lower.includes('hello') || lower.includes('hi')) return 'Hello! How can I assist you today?';
  return 'I am here to help! Please ask me anything about PeopleFirst.';
};

const AIAssistantPage = () => {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: '👋 Hello! I am your PeopleFirst AI Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages([...messages, { sender: 'user', text: input }]);
    setTimeout(() => {
      setMessages(msgs => [...msgs, { sender: 'ai', text: getAIResponse(input) }]);
    }, 700);
    setInput('');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e3f0ff 0%, #f9f9f9 100%)', position: 'relative' }}>
      <div className="container py-5">
        <h2 className="fw-bold mb-4 text-primary">AI Assistant</h2>
        <div className="mb-4">
          <h5>What can the AI Assistant do?</h5>
          <ul>
            {exampleActivities.map((act, idx) => (
              <li key={idx}>{act}</li>
            ))}
          </ul>
        </div>
        {/* Floating Chat Card */}
        <div className="card shadow-lg mb-4 ai-float-chat" style={{ maxWidth: 600, margin: '0 auto', borderRadius: 24, boxShadow: '0 8px 32px rgba(33, 82, 255, 0.15)' }}>
          <div className="card-body" style={{ minHeight: 320, background: '#fff', borderRadius: 24, position: 'relative', overflow: 'hidden' }}>
            <div style={{ maxHeight: 220, overflowY: 'auto', padding: '0 2px 0 0' }}>
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`mb-2 d-flex animate__animated ${msg.sender === 'ai' ? 'animate__fadeInLeft' : 'animate__fadeInRight'}`}
                  style={{ justifyContent: msg.sender === 'ai' ? 'flex-start' : 'flex-end' }}
                >
                  <div
                    style={{
                      background: msg.sender === 'ai' ? '#e3f0ff' : '#2563eb',
                      color: msg.sender === 'ai' ? '#03346c' : '#fff',
                      borderRadius: 18,
                      padding: '10px 18px',
                      maxWidth: 320,
                      boxShadow: msg.sender === 'ai' ? '0 2px 8px #e3f0ff' : '0 2px 8px #2563eb22',
                      fontSize: 16,
                      fontWeight: 500,
                      marginLeft: msg.sender === 'ai' ? 0 : 40,
                      marginRight: msg.sender === 'ai' ? 40 : 0,
                      transition: 'all 0.3s'
                    }}
                  >
                    {msg.sender === 'ai' ? '🤖 ' : '🧑 '}{msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
            <form className="d-flex mt-3" onSubmit={handleSend} autoComplete="off">
              <input
                className="form-control me-2"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your message..."
                style={{ borderRadius: 20, fontSize: 16, boxShadow: '0 1px 4px #e3f0ff' }}
                autoFocus
              />
              <button className="btn btn-primary" style={{ borderRadius: 20, minWidth: 80 }} type="submit">Send</button>
            </form>
          </div>
        </div>
        {/* Floating Quick Access Button */}
        <a href="#" className="ai-float-btn" style={{
          position: 'fixed',
          bottom: 32,
          right: 32,
          zIndex: 9999,
          background: '#2563eb',
          color: '#fff',
          borderRadius: '50%',
          width: 60,
          height: 60,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 16px #2563eb55',
          fontSize: 32,
          textDecoration: 'none',
          transition: 'background 0.2s',
        }}
          title="AI Assistant Quick Access"
        >
          🤖
        </a>
      </div>
      {/* Animate.css CDN for animations */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" />
    </div>
  );
};

export default AIAssistantPage;
