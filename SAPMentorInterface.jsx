/**
 * SAP MM Expert Mentor Interface
 * Developed by: Moustafa 
 * Company: CERTIFIED IT CONSULTANTS
 * Description: A professional AI Mentor interface for SAP Materials Management.
 */

import React, { useState } from 'react';
import { 
  MessageSquare, 
  Send, 
  Database, 
  ShoppingCart, 
  Box, 
  FileText, 
  Activity,
  Award
} from 'lucide-react';

const SAPMentorInterface = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'mentor',
      text: 'Welcome to the SAP MM Expert Mentor. I am ready to assist you with master data configuration, procurement lifecycles, and MM-FI integration. Please let me know your current experience level (Beginner, Intermediate, Advanced) and your specific business requirement or error code.'
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    setMessages([...messages, { id: Date.now(), sender: 'user', text: inputValue }]);
    setInputValue('');
    
    // Simulate AI response delay
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'mentor',
        text: 'Thank you for providing those details. Let me analyze the configuration table entries and suggest the appropriate T-codes (e.g., SPRO, OBYC, or MIGO) to resolve this issue.'
      }]);
    }, 1500);
  };

  const coreTopics = [
    { icon: <Database size={18} />, title: 'Master Data', desc: 'Material, Vendor, PIR' },
    { icon: <ShoppingCart size={18} />, title: 'Procurement', desc: 'PR, RFQ, PO, Agreements' },
    { icon: <Box size={18} />, title: 'Inventory Mgt', desc: 'GR, GI, Transfer Postings' },
    { icon: <FileText size={18} />, title: 'LIV Verification', desc: 'MIRO, Tolerances, Blocks' },
    { icon: <Activity size={18} />, title: 'MM-FI Integration', desc: 'OBYC, Movement Types' },
  ];

  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* 1. Professional Header */}
      <header className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white shadow-lg z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white p-2 rounded-lg shadow-sm">
              <Award className="text-blue-900" size={24} />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-wider text-blue-200 uppercase">
                Created By: CERTIFIED IT CONSULTANTS
              </h1>
              <h2 className="text-xl font-semibold">SAP MM Expert Mentor</h2>
            </div>
          </div>
          <div className="hidden md:flex space-x-3">
            <span className="px-3 py-1 bg-blue-800/50 rounded-full text-sm text-blue-100 border border-blue-700">ECC 6.0</span>
            <span className="px-3 py-1 bg-blue-800/50 rounded-full text-sm text-blue-100 border border-blue-700">S/4HANA</span>
            <span className="px-3 py-1 bg-blue-800/50 rounded-full text-sm text-blue-100 border border-blue-700">C_TS452</span>
          </div>
        </div>
      </header>

      {/* 2. Main Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex overflow-hidden">
        
        {/* Left Sidebar - Core Topics Overview */}
        <aside className="w-80 bg-white border-r border-slate-200 flex-shrink-0 hidden lg:flex flex-col p-6 overflow-y-auto">
          <div className="mb-8">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Core Competencies</h3>
            <div className="space-y-3">
              {coreTopics.map((topic, index) => (
                <div key={index} className="flex items-start p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer">
                  <div className="p-2 bg-blue-100 text-blue-700 rounded-lg mr-3">
                    {topic.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800">{topic.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{topic.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-auto">
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
              <h4 className="text-sm font-bold text-indigo-900 mb-2">Operational Protocol</h4>
              <ul className="text-xs text-indigo-700 space-y-2">
                <li>• Step-by-step troubleshooting</li>
                <li>• Real-world configuration scenarios</li>
                <li>• Best practices & optimization</li>
              </ul>
            </div>
          </div>
        </aside>

        {/* Right Section - Chat Interface */}
        <main className="flex-1 flex flex-col bg-white">
          
          {/* Chat Messages Area */}
          <div className="flex-1 p-6 overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-slate-50/50">
            <div className="max-w-3xl mx-auto space-y-6">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
                    msg.sender === 'user' 
                      ? 'bg-blue-600 text-white rounded-br-none' 
                      : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none'
                  }`}>
                    {msg.sender === 'mentor' && (
                      <div className="flex items-center space-x-2 mb-2">
                        <MessageSquare size={16} className="text-blue-500" />
                        <span className="text-xs font-bold text-slate-400">SAP MM MENTOR</span>
                      </div>
                    )}
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-slate-200">
            <div className="max-w-3xl mx-auto">
              <form onSubmit={handleSendMessage} className="relative flex items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Describe your SAP MM scenario, error code, or configuration issue..."
                  className="w-full pl-4 pr-12 py-4 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <button 
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="absolute right-2 p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 transition-colors"
                >
                  <Send size={20} />
                </button>
              </form>
              <div className="flex justify-center mt-3 space-x-6 text-xs text-slate-400 font-medium">
                <span>Select Level:</span>
                <label className="cursor-pointer hover:text-blue-600"><input type="radio" name="level" className="mr-1" defaultChecked /> Beginner</label>
                <label className="cursor-pointer hover:text-blue-600"><input type="radio" name="level" className="mr-1" /> Intermediate</label>
                <label className="cursor-pointer hover:text-blue-600"><input type="radio" name="level" className="mr-1" /> Advanced</label>
              </div>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default SAPMentorInterface;
