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
    const [isLoading, setIsLoading] = useState(false);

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
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: currentText }),
            });

            const data = await response.json();

            // Display the response - API returns user-friendly error messages
            const responseText = data.answer || data.error || "I apologize, but I encountered an error. Please try again.";

            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: responseText,
                sender: 'bot'
            }]);
        } catch (error) {
            console.error('Chat Error:', error);
            // Network or unexpected errors
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: "I'm having trouble connecting. Please check your connection and try again.",
                sender: 'bot'
            }]);
        } finally {
            setIsLoading(false);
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
                                <h3 className="font-bold font-serif">EKRAM Assistant</h3>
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

                            {/* Typing Indicator */}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="bg-white text-gray-800 shadow-sm rounded-lg rounded-tl-none border border-gray-100 p-3 flex gap-1">
                                        <motion.span
                                            animate={{ y: [0, -6, 0] }}
                                            transition={{ duration: 0.6, repeat: Infinity }}
                                            className="w-2 h-2 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2]"
                                        />
                                        <motion.span
                                            animate={{ y: [0, -6, 0] }}
                                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.1 }}
                                            className="w-2 h-2 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2]"
                                        />
                                        <motion.span
                                            animate={{ y: [0, -6, 0] }}
                                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                                            className="w-2 h-2 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2]"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Input */}
                        <div className="p-4 bg-white border-t border-gray-100">
                            <form onSubmit={handleSubmit} className="flex gap-2">
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    placeholder="Type a message..."
                                    disabled={isLoading}
                                    className="flex-1 p-2 border border-gray-200 rounded-md focus:outline-none focus:border-[#5A7D5C] text-sm disabled:bg-gray-50"
                                />
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="p-2 bg-[#5A7D5C] text-white rounded-md hover:bg-[#4a6d4c] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <FiSend size={18} />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Chat toggle button */}
            {!isOpen && (
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={toggleChat}
                    className="bg-[#5A7D5C] text-white p-4 rounded-full shadow-lg hover:bg-[#4a6d4c] transition-colors"
                    title="Chat with us"
                >
                    <FiMessageSquare size={24} />
                </motion.button>
            )}
        </div>
    );
}
