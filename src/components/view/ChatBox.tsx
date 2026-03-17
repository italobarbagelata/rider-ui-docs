'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Avatar, Input } from '@rider-ui/rider-ui';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  avatar?: string;
}

interface ChatBoxProps {
  title?: string;
  subtitle?: string;
  placeholder?: string;
  initialMessages?: Message[];
  onSendMessage?: (message: string) => Promise<string | void>;
  botName?: string;
  botAvatar?: string;
  userName?: string;
  userAvatar?: string;
}

export default function ChatBox({
  title = 'Chat',
  subtitle = 'Online',
  placeholder = 'Type a message...',
  initialMessages = [],
  onSendMessage,
  botName = 'Assistant',
  botAvatar,
  userName = 'You',
  userAvatar,
}: ChatBoxProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      if (onSendMessage) {
        const response = await onSendMessage(inputValue);
        if (response) {
          const botMessage: Message = {
            id: (Date.now() + 1).toString(),
            content: response,
            sender: 'bot',
            timestamp: new Date(),
          };
          setMessages((prev) => [...prev, botMessage]);
        }
      } else {
        // Demo mode - simulate response
        await new Promise((resolve) => setTimeout(resolve, 1000));
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: "Thanks for your message! This is a demo response from the chatbot.",
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
      }
    } finally {
      setIsTyping(false);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="w-full max-w-md mx-auto bg-background border border-border rounded-2xl overflow-hidden shadow-lg flex flex-col h-[600px]">
      {/* Header */}
      <div className="px-4 py-3 bg-primary text-primary-foreground flex items-center gap-3">
        <Avatar
          size="md"
          src={botAvatar}
          fallback={botName.charAt(0)}
          alt={botName}
        />
        <div className="flex-1">
          <h3 className="font-semibold">{title}</h3>
          <p className="text-xs opacity-80">{subtitle}</p>
        </div>
        <Button variant="ghost" size="icon-sm" className="text-primary-foreground hover:bg-primary-foreground/10">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </Button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`flex items-end gap-2 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <Avatar
                size="sm"
                src={message.sender === 'user' ? userAvatar : botAvatar}
                fallback={message.sender === 'user' ? userName.charAt(0) : botName.charAt(0)}
                alt={message.sender === 'user' ? userName : botName}
              />
              <div
                className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                  message.sender === 'user'
                    ? 'bg-primary text-primary-foreground rounded-br-sm'
                    : 'bg-background border border-border rounded-bl-sm'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-end gap-2"
          >
            <Avatar
              size="sm"
              src={botAvatar}
              fallback={botName.charAt(0)}
              alt={botName}
            />
            <div className="bg-background border border-border px-4 py-2 rounded-2xl rounded-bl-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border bg-background">
        <div className="flex gap-2">
          <Button variant="ghost" size="icon-sm">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
            </svg>
          </Button>
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={placeholder}
            className="flex-1"
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          />
          <Button onClick={handleSend} disabled={!inputValue.trim()}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </Button>
        </div>
      </div>
    </div>
  );
}
