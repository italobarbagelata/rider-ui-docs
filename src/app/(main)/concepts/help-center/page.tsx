'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, Input, Button, Badge, Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@rider-ui/rider-ui';
import { motion } from 'framer-motion';

interface Article {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  views: number;
}

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

const categories = [
  { id: 'getting-started', title: 'Getting Started', icon: '🚀', count: 8, color: 'bg-blue-500' },
  { id: 'account', title: 'Account & Billing', icon: '👤', count: 12, color: 'bg-green-500' },
  { id: 'features', title: 'Features & Tools', icon: '⚡', count: 15, color: 'bg-purple-500' },
  { id: 'troubleshooting', title: 'Troubleshooting', icon: '🔧', count: 10, color: 'bg-orange-500' },
  { id: 'security', title: 'Security & Privacy', icon: '🔒', count: 7, color: 'bg-red-500' },
  { id: 'integrations', title: 'Integrations', icon: '🔗', count: 9, color: 'bg-cyan-500' },
];

const popularArticles: Article[] = [
  { id: '1', title: 'How to create your first project', category: 'Getting Started', excerpt: 'Learn how to set up and configure your first project in minutes.', views: 2450 },
  { id: '2', title: 'Managing team members and permissions', category: 'Account & Billing', excerpt: 'Invite team members and set up role-based access control.', views: 1890 },
  { id: '3', title: 'Connecting third-party integrations', category: 'Integrations', excerpt: 'Step-by-step guide to connect your favorite tools.', views: 1654 },
  { id: '4', title: 'Troubleshooting common errors', category: 'Troubleshooting', excerpt: 'Solutions to the most frequently encountered issues.', views: 1432 },
  { id: '5', title: 'Best practices for security', category: 'Security & Privacy', excerpt: 'Keep your account and data secure with these tips.', views: 1298 },
];

const faqs: FAQ[] = [
  {
    question: 'How do I reset my password?',
    answer: 'To reset your password, click on the "Forgot Password" link on the login page. Enter your email address and we\'ll send you a link to reset your password. The link expires after 24 hours for security reasons.',
    category: 'Account & Billing',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans. All payments are processed securely through Stripe.',
    category: 'Account & Billing',
  },
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes, you can cancel your subscription at any time from your account settings. Your access will continue until the end of your current billing period. We don\'t offer refunds for partial months.',
    category: 'Account & Billing',
  },
  {
    question: 'How do I invite team members?',
    answer: 'Go to Settings > Team > Invite Members. Enter their email addresses and select their role (Admin, Editor, or Viewer). They\'ll receive an invitation email to join your workspace.',
    category: 'Getting Started',
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We use industry-standard encryption (AES-256) for data at rest and TLS 1.3 for data in transit. We\'re SOC 2 Type II certified and GDPR compliant. Regular security audits are performed by third-party firms.',
    category: 'Security & Privacy',
  },
  {
    question: 'What integrations are available?',
    answer: 'We offer native integrations with Slack, GitHub, Jira, Figma, Google Workspace, Microsoft 365, and many more. You can also use our API and Zapier integration for custom workflows.',
    category: 'Integrations',
  },
  {
    question: 'How do I export my data?',
    answer: 'You can export your data anytime from Settings > Data > Export. Choose your preferred format (JSON, CSV, or PDF) and we\'ll prepare a download link. Large exports may take a few minutes to process.',
    category: 'Features & Tools',
  },
  {
    question: 'Do you offer a free trial?',
    answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required to start. At the end of your trial, you can choose a plan that fits your needs.',
    category: 'Getting Started',
  },
];

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredArticles = popularArticles.filter((article) => {
    const matchesSearch =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-8 px-4 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-2xl"
      >
        <h1 className="text-3xl font-bold mb-2">How can we help you?</h1>
        <p className="text-muted-foreground mb-6">Search our knowledge base or browse categories below</p>
        <div className="max-w-xl mx-auto">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <Input
              placeholder="Search for articles, questions, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
        </div>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h2 className="text-xl font-semibold mb-4">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <Card
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedCategory === category.title ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedCategory(selectedCategory === category.title ? null : category.title)}
              >
                <CardContent className="p-4 text-center">
                  <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center text-2xl mx-auto mb-3`}>
                    {category.icon}
                  </div>
                  <h3 className="font-medium text-sm mb-1">{category.title}</h3>
                  <p className="text-xs text-muted-foreground">{category.count} articles</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        {selectedCategory && (
          <div className="mt-4 flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Filtering by:</span>
            <Badge variant="secondary" className="flex items-center gap-1">
              {selectedCategory}
              <button onClick={() => setSelectedCategory(null)} className="ml-1 hover:text-foreground">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </Badge>
          </div>
        )}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <h2 className="font-semibold">Frequently Asked Questions</h2>
              <Badge variant="secondary">{filteredFaqs.length} questions</Badge>
            </CardHeader>
            <CardContent>
              {filteredFaqs.length > 0 ? (
                <Accordion className="space-y-2">
                  {filteredFaqs.map((faq, index) => (
                    <AccordionItem key={index} value={`faq-${index}`}>
                      <AccordionTrigger>
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{faq.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="pl-8 text-sm text-muted-foreground">
                          <Badge variant="outline" className="mb-2 text-xs">{faq.category}</Badge>
                          <p>{faq.answer}</p>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <svg className="w-12 h-12 mx-auto mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p>No questions found matching your search.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Popular Articles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-fit">
            <CardHeader>
              <h2 className="font-semibold">Popular Articles</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              {filteredArticles.map((article) => (
                <div
                  key={article.id}
                  className="p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className="font-medium text-sm">{article.title}</h4>
                    <Badge variant="outline" className="text-xs shrink-0">{article.views} views</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{article.excerpt}</p>
                  <Badge variant="secondary" className="text-xs">{article.category}</Badge>
                </div>
              ))}
              {filteredArticles.length === 0 && (
                <p className="text-center text-muted-foreground py-4">No articles found.</p>
              )}
            </CardContent>
          </Card>

          {/* Contact Support */}
          <Card className="mt-6">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <h3 className="font-semibold mb-2">Still need help?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Our support team is here to assist you
              </p>
              <Button className="w-full">Contact Support</Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
