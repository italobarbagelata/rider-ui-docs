'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, Avatar, Input, Button, Badge, Checkbox, Dialog, FormItem } from '@rider-ui/rider-ui';
import { motion, AnimatePresence } from 'framer-motion';

interface Email {
  id: string;
  from: { name: string; email: string; avatar: string };
  subject: string;
  preview: string;
  content: string;
  date: string;
  isRead: boolean;
  isStarred: boolean;
  labels: string[];
  folder: 'inbox' | 'sent' | 'drafts' | 'trash' | 'spam';
}

const initialEmails: Email[] = [
  {
    id: '1',
    from: { name: 'Alice Johnson', email: 'alice@example.com', avatar: 'AJ' },
    subject: 'Project Update - Q1 Review',
    preview: 'Hi team, I wanted to share the latest updates on our Q1 progress...',
    content: 'Hi team,\n\nI wanted to share the latest updates on our Q1 progress. We have successfully completed all major milestones and are on track for the Q2 launch.\n\nKey highlights:\n- Completed the redesign of the dashboard\n- Integrated new analytics features\n- Fixed 47 bugs from user feedback\n\nPlease review the attached documents and let me know if you have any questions.\n\nBest regards,\nAlice',
    date: '10:30 AM',
    isRead: false,
    isStarred: true,
    labels: ['work', 'important'],
    folder: 'inbox',
  },
  {
    id: '2',
    from: { name: 'Bob Smith', email: 'bob@example.com', avatar: 'BS' },
    subject: 'Meeting Tomorrow',
    preview: 'Just a reminder about our meeting scheduled for tomorrow at 2 PM...',
    content: 'Hi,\n\nJust a reminder about our meeting scheduled for tomorrow at 2 PM. We will be discussing the new feature roadmap.\n\nAgenda:\n1. Review current progress\n2. Discuss blockers\n3. Plan for next sprint\n\nSee you there!\nBob',
    date: '9:15 AM',
    isRead: true,
    isStarred: false,
    labels: ['meeting'],
    folder: 'inbox',
  },
  {
    id: '3',
    from: { name: 'Carol Williams', email: 'carol@example.com', avatar: 'CW' },
    subject: 'Design Files Ready',
    preview: 'The design files for the new landing page are ready for review...',
    content: 'Hello,\n\nThe design files for the new landing page are ready for review. You can find them in the shared drive.\n\nPlease provide feedback by end of week.\n\nThanks,\nCarol',
    date: 'Yesterday',
    isRead: true,
    isStarred: true,
    labels: ['design'],
    folder: 'inbox',
  },
  {
    id: '4',
    from: { name: 'Newsletter', email: 'news@example.com', avatar: 'NL' },
    subject: 'Weekly Tech Digest',
    preview: 'Your weekly roundup of the latest in technology and development...',
    content: 'Your weekly roundup of the latest in technology and development.\n\n- New React features announced\n- TypeScript 5.4 released\n- Best practices for 2024\n\nRead more on our website.',
    date: 'Feb 15',
    isRead: true,
    isStarred: false,
    labels: ['newsletter'],
    folder: 'inbox',
  },
];

const folders = [
  { id: 'inbox', label: 'Inbox', icon: '📥', count: 12 },
  { id: 'sent', label: 'Sent', icon: '📤', count: 0 },
  { id: 'drafts', label: 'Drafts', icon: '📝', count: 3 },
  { id: 'trash', label: 'Trash', icon: '🗑️', count: 0 },
  { id: 'spam', label: 'Spam', icon: '⚠️', count: 2 },
];

const labels = [
  { id: 'work', label: 'Work', color: 'bg-blue-500' },
  { id: 'important', label: 'Important', color: 'bg-red-500' },
  { id: 'meeting', label: 'Meeting', color: 'bg-green-500' },
  { id: 'design', label: 'Design', color: 'bg-purple-500' },
  { id: 'newsletter', label: 'Newsletter', color: 'bg-gray-500' },
];

export default function MailPage() {
  const [emails, setEmails] = useState<Email[]>(initialEmails);
  const [selectedFolder, setSelectedFolder] = useState('inbox');
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isComposeOpen, setIsComposeOpen] = useState(false);

  const filteredEmails = emails.filter(
    (e) =>
      e.folder === selectedFolder &&
      (e.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        e.from.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleEmailSelection = (id: string) => {
    setSelectedEmails((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const toggleStar = (id: string) => {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, isStarred: !e.isStarred } : e))
    );
  };

  const markAsRead = (id: string) => {
    setEmails((prev) =>
      prev.map((e) => (e.id === id ? { ...e, isRead: true } : e))
    );
  };

  return (
    <div className="h-[calc(100vh-120px)]">
      <div className="flex h-full gap-6">
        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-64 flex-shrink-0"
        >
          <Card className="h-full flex flex-col">
            <CardContent className="p-4">
              <Button className="w-full mb-4" onClick={() => setIsComposeOpen(true)}>
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Compose
              </Button>

              {/* Folders */}
              <div className="space-y-1 mb-6">
                {folders.map((folder) => (
                  <button
                    key={folder.id}
                    onClick={() => {
                      setSelectedFolder(folder.id);
                      setSelectedEmail(null);
                    }}
                    className={`
                      w-full flex items-center justify-between px-3 py-2 rounded-lg transition-colors
                      ${selectedFolder === folder.id ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'}
                    `}
                  >
                    <span className="flex items-center gap-2">
                      <span>{folder.icon}</span>
                      <span className="text-sm font-medium">{folder.label}</span>
                    </span>
                    {folder.count > 0 && (
                      <Badge variant={selectedFolder === folder.id ? 'secondary' : 'outline'} className="text-xs">
                        {folder.count}
                      </Badge>
                    )}
                  </button>
                ))}
              </div>

              {/* Labels */}
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Labels</p>
                <div className="space-y-1">
                  {labels.map((label) => (
                    <div key={label.id} className="flex items-center gap-2 px-3 py-1.5">
                      <div className={`w-2 h-2 rounded-full ${label.color}`} />
                      <span className="text-sm">{label.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Email List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-96 flex-shrink-0"
        >
          <Card className="h-full flex flex-col">
            <CardHeader className="border-b border-border">
              <Input
                placeholder="Search emails..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto p-0">
              <div className="divide-y divide-border">
                {filteredEmails.map((email) => (
                  <div
                    key={email.id}
                    onClick={() => {
                      setSelectedEmail(email);
                      markAsRead(email.id);
                    }}
                    className={`
                      p-4 cursor-pointer transition-colors
                      ${selectedEmail?.id === email.id ? 'bg-muted' : 'hover:bg-muted/50'}
                      ${!email.isRead ? 'bg-primary/5' : ''}
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <Checkbox
                        checked={selectedEmails.includes(email.id)}
                        onChange={() => toggleEmailSelection(email.id)}
                        onClick={(e) => e.stopPropagation()}
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStar(email.id);
                        }}
                        className={email.isStarred ? 'text-yellow-500' : 'text-muted-foreground hover:text-yellow-500'}
                      >
                        <svg className="w-4 h-4" fill={email.isStarred ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                        </svg>
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className={`text-sm truncate ${!email.isRead ? 'font-semibold' : ''}`}>
                            {email.from.name}
                          </p>
                          <span className="text-xs text-muted-foreground">{email.date}</span>
                        </div>
                        <p className={`text-sm truncate ${!email.isRead ? 'font-medium' : ''}`}>
                          {email.subject}
                        </p>
                        <p className="text-xs text-muted-foreground truncate mt-1">
                          {email.preview}
                        </p>
                        <div className="flex gap-1 mt-2">
                          {email.labels.map((labelId) => {
                            const label = labels.find((l) => l.id === labelId);
                            return label ? (
                              <div
                                key={labelId}
                                className={`w-2 h-2 rounded-full ${label.color}`}
                              />
                            ) : null;
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Email Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1"
        >
          <Card className="h-full flex flex-col">
            {selectedEmail ? (
              <>
                <CardHeader className="border-b border-border">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <Avatar fallback={selectedEmail.from.avatar} className="w-12 h-12" />
                      <div>
                        <p className="font-semibold">{selectedEmail.from.name}</p>
                        <p className="text-sm text-muted-foreground">{selectedEmail.from.email}</p>
                        <p className="text-xs text-muted-foreground mt-1">To: me</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{selectedEmail.date}</span>
                      <Button variant="ghost" size="icon-sm">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                        </svg>
                      </Button>
                      <Button variant="ghost" size="icon-sm">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                        </svg>
                      </Button>
                    </div>
                  </div>
                  <h2 className="text-xl font-semibold mt-4">{selectedEmail.subject}</h2>
                </CardHeader>
                <CardContent className="flex-1 overflow-y-auto p-6">
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">
                    {selectedEmail.content}
                  </div>
                </CardContent>
                <div className="p-4 border-t border-border">
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                      </svg>
                      Reply
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                      Forward
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <p>Select an email to read</p>
                </div>
              </div>
            )}
          </Card>
        </motion.div>
      </div>

      {/* Compose Dialog */}
      <Dialog
        isOpen={isComposeOpen}
        onClose={() => setIsComposeOpen(false)}
        title="New Message"
        footer={
          <>
            <Button variant="outline" onClick={() => setIsComposeOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsComposeOpen(false)}>
              <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              Send
            </Button>
          </>
        }
      >
        <div className="space-y-4 py-4">
          <FormItem label="To">
            <Input placeholder="recipient@example.com" />
          </FormItem>
          <FormItem label="Subject">
            <Input placeholder="Enter subject" />
          </FormItem>
          <FormItem label="Message">
            <textarea
              className="w-full h-48 px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              placeholder="Write your message..."
            />
          </FormItem>
        </div>
      </Dialog>
    </div>
  );
}
