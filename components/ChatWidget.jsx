'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi';

export default function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, text: 'Hello! How can I help you regarding EKRAM ORIGINAL today?', sender: 'bot' }
    ]);
    const [inputText, setInputText] = useState('');

    const toggleChat = () => setIsOpen(!isOpen);

    // Rate limiting constants
    const MAX_DAILY_MESSAGES = 10;
    const STORAGE_KEY = 'pd_chat_limit';

    // Helper to check and update limit
    const checkLimit = () => {
        try {
            const today = new Date().toDateString();
            const stored = localStorage.getItem(STORAGE_KEY);
            let data = stored ? JSON.parse(stored) : { count: 0, date: today };

            // Reset if different day
            if (data.date !== today) {
                data = { count: 0, date: today };
            }

            if (data.count >= MAX_DAILY_MESSAGES) {
                return false;
            }

            // Increment and save
            data.count += 1;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Rate limit error', e);
            // In case of error (e.g. storage disabled), allow for now or block. 
            // Better to allow to not break UX, or block if strict. 
            // Let's return true but log it.
            return true;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const currentText = inputText;

        // Check rate limit
        if (!checkLimit()) {
            setMessages(prev => [...prev, {
                id: Date.now(),
                text: currentText,
                sender: 'user'
            }, {
                id: Date.now() + 1,
                text: `Daily message limit (${MAX_DAILY_MESSAGES}) reached. Please try again tomorrow.`,
                sender: 'bot'
            }]);
            setInputText('');
            return;
        }

        // Add user message
        const newMessage = { id: Date.now(), text: currentText, sender: 'user' };
        setMessages(prev => [...prev, newMessage]);
        setInputText('');

        try {
            const response = await fetch('https://n8n.r3bel.in/webhook/vertex-chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: currentText }),
            });

            const data = await response.json();

            // Add bot response (PD)
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: data.answer,
                sender: 'bot'
            }]);
        } catch (error) {
            console.error('Chat Error:', error);
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: "Sorry, I'm having trouble connecting right now.",
                sender: 'bot'
            }]);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="absolute bottom-20 right-0 w-[350px] bg-white rounded-lg shadow-2xl overflow-hidden border border-gray-100"
                    >
                        {/* Header */}
                        <div className="bg-[#5A7D5C] p-4 flex justify-between items-center text-white">
                            <div>
                                <h3 className="font-bold font-serif">PD</h3>
                                <p className="text-xs text-gray-200">Online</p>
                            </div>
                            <button onClick={toggleChat} className="hover:text-gray-200">
                                <FiX size={20} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="h-[400px] overflow-y-auto p-4 space-y-4 bg-[#F8F6F1]">
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-lg text-sm ${msg.sender === 'user'
                                            ? 'bg-[#333333] text-white rounded-tr-none'
                                            : 'bg-white text-gray-800 shadow-sm rounded-tl-none border border-gray-100'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input */}
                        <div className="p-4 bg-white border-t border-gray-100">
                            <form onSubmit={handleSubmit} className="flex gap-2">
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    placeholder="Type a message..."
                                    className="flex-1 p-2 border border-gray-200 rounded-md focus:outline-none focus:border-[#5A7D5C] text-sm"
                                />
                                <button
                                    type="submit"
                                    className="bg-[#5A7D5C] text-white p-2 rounded-md hover:bg-[#4a6b4c] transition-colors"
                                >
                                    <FiSend size={18} />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={toggleChat}
                className="w-14 h-14 bg-[#333333] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-black transition-transform hover:scale-105"
            >
                {isOpen ? <FiX size={24} /> : <FiMessageSquare size={24} />}
            </button>
        </div>
    );
}
