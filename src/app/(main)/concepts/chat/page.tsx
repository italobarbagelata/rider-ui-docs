'use client';

import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, Avatar, Input, Button, Badge, Skeleton } from '@rider-ui/rider-ui';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'other';
  timestamp: Date;
  status?: 'sent' | 'delivered' | 'read';
}

interface Contact {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  lastMessage: string;
  unread: number;
  lastSeen: string;
}

const initialContacts: Contact[] = [
  { id: '1', name: 'Alice Johnson', avatar: 'AJ', status: 'online', lastMessage: 'Hey, how are you?', unread: 2, lastSeen: '2 min ago' },
  { id: '2', name: 'Bob Smith', avatar: 'BS', status: 'away', lastMessage: 'The meeting is at 3 PM', unread: 0, lastSeen: '1 hour ago' },
  { id: '3', name: 'Carol Williams', avatar: 'CW', status: 'online', lastMessage: 'Thanks for the update!', unread: 1, lastSeen: '5 min ago' },
  { id: '4', name: 'David Brown', avatar: 'DB', status: 'offline', lastMessage: 'See you tomorrow', unread: 0, lastSeen: 'Yesterday' },
  { id: '5', name: 'Eva Martinez', avatar: 'EM', status: 'online', lastMessage: 'Great work on the project!', unread: 0, lastSeen: 'Just now' },
];

const initialMessages: Record<string, Message[]> = {
  '1': [
    { id: '1', content: 'Hey! How are you doing?', sender: 'other', timestamp: new Date(Date.now() - 3600000), status: 'read' },
    { id: '2', content: "I'm good, thanks! Working on the new project.", sender: 'user', timestamp: new Date(Date.now() - 3500000), status: 'read' },
    { id: '3', content: "That sounds exciting! What's it about?", sender: 'other', timestamp: new Date(Date.now() - 3400000), status: 'read' },
    { id: '4', content: "It's a new dashboard using Rider UI components.", sender: 'user', timestamp: new Date(Date.now() - 3300000), status: 'read' },
    { id: '5', content: 'Hey, how are you?', sender: 'other', timestamp: new Date(Date.now() - 120000), status: 'delivered' },
  ],
  '2': [
    { id: '1', content: 'Hi Bob! Ready for the meeting?', sender: 'user', timestamp: new Date(Date.now() - 7200000), status: 'read' },
    { id: '2', content: 'The meeting is at 3 PM', sender: 'other', timestamp: new Date(Date.now() - 7100000), status: 'read' },
  ],
  '3': [
    { id: '1', content: 'Just sent you the design files', sender: 'user', timestamp: new Date(Date.now() - 1800000), status: 'read' },
    { id: '2', content: 'Thanks for the update!', sender: 'other', timestamp: new Date(Date.now() - 300000), status: 'read' },
  ],
};

const statusColors = {
  online: 'bg-green-500',
  away: 'bg-yellow-500',
  offline: 'bg-gray-400',
};

export default function ChatPage() {
  const [contacts] = useState<Contact[]>(initialContacts);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(contacts[0]);
  const [messages, setMessages] = useState<Record<string, Message[]>>(initialMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedContact]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedContact) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: 'user',
      timestamp: new Date(),
      status: 'sent',
    };

    setMessages((prev) => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] || []), newMsg],
    }));
    setNewMessage('');

    // Simulate typing and response
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const response: Message = {
        id: (Date.now() + 1).toString(),
        content: 'Thanks for your message! I\'ll get back to you soon.',
        sender: 'other',
        timestamp: new Date(),
        status: 'delivered',
      };
      setMessages((prev) => ({
        ...prev,
        [selectedContact.id]: [...(prev[selectedContact.id] || []), response],
      }));
    }, 2000);
  };

  const filteredContacts = contacts.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentMessages = selectedContact ? messages[selectedContact.id] || [] : [];

  return (
    <div className="h-[calc(100vh-120px)]">
      <div className="flex h-full gap-6">
        {/* Contacts Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-80 flex-shrink-0"
        >
          <Card className="h-full flex flex-col">
            <CardHeader className="border-b border-border">
              <h2 className="font-semibold">Messages</h2>
              <Input
                placeholder="Search contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="mt-2"
              />
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-0">
              <div className="divide-y divide-border">
                {filteredContacts.map((contact) => (
                  <div
                    key={contact.id}
                    onClick={() => setSelectedContact(contact)}
                    className={`
                      flex items-center gap-3 p-4 cursor-pointer transition-colors
                      ${selectedContact?.id === contact.id ? 'bg-muted' : 'hover:bg-muted/50'}
                    `}
                  >
                    <div className="relative">
                      <Avatar fallback={contact.avatar} className="w-10 h-10" />
                      <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background ${statusColors[contact.status]}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm truncate">{contact.name}</p>
                        <span className="text-xs text-muted-foreground">{contact.lastSeen}</span>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{contact.lastMessage}</p>
                    </div>
                    {contact.unread > 0 && (
                      <Badge className="ml-2">{contact.unread}</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Chat Area */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1"
        >
          <Card className="h-full flex flex-col">
            {selectedContact ? (
              <>
                {/* Chat Header */}
                <CardHeader className="border-b border-border flex flex-row items-center gap-4">
                  <div className="relative">
                    <Avatar fallback={selectedContact.avatar} className="w-10 h-10" />
                    <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background ${statusColors[selectedContact.status]}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{selectedContact.name}</p>
                    <p className="text-sm text-muted-foreground capitalize">{selectedContact.status}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon-sm">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </Button>
                    <Button variant="ghost" size="icon-sm">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </Button>
                    <Button variant="ghost" size="icon-sm">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                      </svg>
                    </Button>
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                  <AnimatePresence>
                    {currentMessages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`
                            max-w-[70%] px-4 py-2 rounded-2xl
                            ${message.sender === 'user'
                              ? 'bg-primary text-primary-foreground rounded-br-none'
                              : 'bg-muted rounded-bl-none'
                            }
                          `}
                        >
                          <p className="text-sm">{message.content}</p>
                          <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex gap-2 items-center"
                    >
                      <Avatar fallback={selectedContact.avatar} className="w-8 h-8" />
                      <div className="bg-muted px-4 py-2 rounded-2xl rounded-bl-none flex gap-1">
                        <Skeleton className="w-2 h-2 rounded-full animate-bounce" />
                        <Skeleton className="w-2 h-2 rounded-full animate-bounce [animation-delay:0.1s]" />
                        <Skeleton className="w-2 h-2 rounded-full animate-bounce [animation-delay:0.2s]" />
                      </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </CardContent>

                {/* Message Input */}
                <div className="p-4 border-t border-border">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon-sm">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                      </svg>
                    </Button>
                    <Input
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                Select a conversation to start chatting
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
