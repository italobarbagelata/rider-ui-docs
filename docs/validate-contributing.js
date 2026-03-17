#!/usr/bin/env node

/**
 * CONTRIBUTING.md Validation Script
 * 
 * This script validates that docs/CONTRIBUTING.md includes all required sections
 * and content as per the acceptance criteria for RIDE-31.
 * 
 * Run: node docs/validate-contributing.js
 */

const fs = require('fs');
const path = require('path');

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function checkSection(content, sectionName, keywords) {
  const sectionRegex = new RegExp(`^## ${sectionName}`, 'mi');
  const sectionExists = sectionRegex.test(content);

  if (!sectionExists) {
    return { found: false, keywords: [] };
  }

  const keywordsFound = keywords.filter((keyword) =>
    new RegExp(keyword, 'i').test(content)
  );

  return {
    found: true,
    keywords: keywordsFound,
    coverage: Math.round((keywordsFound.length / keywords.length) * 100),
  };
}

function validateContributingMd() {
  const filePath = path.join(__dirname, 'CONTRIBUTING.md');

  // Check if file exists
  if (!fs.existsSync(filePath)) {
    log('\n❌ VALIDATION FAILED', 'red');
    log(`File not found: ${filePath}\n`, 'red');
    process.exit(1);
  }

  const content = fs.readFileSync(filePath, 'utf-8');

  log('\n' + '='.repeat(70), 'cyan');
  log('CONTRIBUTING.md Validation Report', 'cyan');
  log('='.repeat(70) + '\n', 'cyan');

  const requirements = [
    {
      name: 'Project Setup Instructions',
      section: 'Project Setup',
      keywords: [
        'npm install',
        'npm run dev',
        'localhost:3000',
        'Development Commands',
      ],
    },
    {
      name: 'Git Workflow & Branch Naming',
      section: 'Git Workflow',
      keywords: [
        'Branch Naming',
        'feature/',
        'fix/',
        'docs/',
        'refactor/',
        'chore/',
        'test/',
        'Workflow Steps',
      ],
    },
    {
      name: 'Code Style Guidelines & ESLint',
      section: 'Code Style Guidelines',
      keywords: [
        'ESLint',
        'npm run lint',
        'Prettier',
        'Indentation',
        'Line length',
        'comments',
      ],
    },
    {
      name: 'TypeScript Strict Mode',
      section: 'TypeScript Requirements',
      keywords: [
        'strict mode',
        'Explicit Types',
        'Interface',
        'avoid `any`',
        'Null Safety',
        'null/undefined',
      ],
    },
    {
      name: 'Component Naming Conventions',
      section: 'Component Naming Conventions',
      keywords: [
        'PascalCase',
        'kebab-case',
        'camelCase',
        'Props',
        'Default export',
        'Named exports',
      ],
    },
    {
      name: 'File Organization',
      section: 'File Organization',
      keywords: [
        'Directory Structure',
        'src/app',
        'src/components',
        'src/configs',
        'src/contexts',
        'Component Organization',
      ],
    },
    {
      name: 'Testing Expectations',
      section: 'Testing Expectations',
      keywords: [
        'Unit Testing',
        'Jest',
        'React Testing Library',
        'E2E Testing',
        'Testing Checklist',
        'Before Submitting',
      ],
    },
    {
      name: 'PR Review Process',
      section: 'PR Review Process',
      keywords: [
        'Pull Request',
        'PR title',
        'PR description',
        'Review Criteria',
        'Code Quality',
        'Consistency',
        'Merging',
      ],
    },
    {
      name: 'Commit Message Format',
      section: 'Commit Message Format',
      keywords: [
        'Format Specification',
        'Type',
        'Scope',
        'Subject',
        'Body',
        'Footer',
        'feat:',
        'fix:',
        'docs:',
      ],
    },
    {
      name: 'Links to Documentation',
      section: 'Additional Resources',
      keywords: [
        'Next.js',
        'React',
        'TypeScript',
        'Tailwind',
        'React Hook Form',
        'Zod',
        'GitHub Issues',
        'README.md',
      ],
    },
  ];

  let passedCount = 0;
  let totalKeywords = 0;
  const results = [];

  requirements.forEach((req) => {
    const result = checkSection(content, req.section, req.keywords);
    totalKeywords += req.keywords.length;

    const status = result.found ? '✅' : '❌';
    const coverage = result.found
      ? `${result.coverage}%`
      : 'Section not found';

    log(`${status} ${req.name}`, result.found ? 'green' : 'red');
    log(`   Section: "${req.section}"`, 'blue');
    log(
      `   Coverage: ${coverage} (${result.keywords.length}/${req.keywords.length} keywords)`,
      result.coverage === 100 ? 'green' : result.coverage >= 80 ? 'yellow' : 'red'
    );

    if (!result.found) {
      log(`   Missing keywords: ${req.keywords.join(', ')}`, 'red');
    } else if (result.coverage < 100) {
      const missing = req.keywords.filter(
        (kw) => !result.keywords.includes(kw)
      );
      log(`   Missing keywords: ${missing.join(', ')}`, 'yellow');
    }

    log('');

    if (result.found && result.coverage === 100) {
      passedCount++;
    }

    results.push({
      name: req.name,
      passed: result.found && result.coverage === 100,
      coverage: result.coverage,
    });
  });

  // Summary
  log('='.repeat(70), 'cyan');
  log('Summary', 'cyan');
  log('='.repeat(70), 'cyan');

  const totalRequirements = requirements.length;
  const passPercentage = Math.round((passedCount / totalRequirements) * 100);

  log(
    `Sections Passed: ${passedCount}/${totalRequirements} (${passPercentage}%)`,
    passedCount === totalRequirements ? 'green' : 'yellow'
  );

  // File statistics
  const lines = content.split('\n').length;
  const words = content.split(/\s+/).length;
  const codeBlocks = (content.match(/```/g) || []).length / 2;

  log(`\nFile Statistics:`, 'blue');
  log(`  Lines: ${lines}`);
  log(`  Words: ${words}`);
  log(`  Code Blocks: ${codeBlocks}`);

  // Table of Contents check
  const hasTableOfContents = content.includes('## Table of Contents');
  log(`\nTable of Contents: ${hasTableOfContents ? '✅ Present' : '❌ Missing'}`, hasTableOfContents ? 'green' : 'yellow');

  // Additional checks
  log('\nAdditional Checks:', 'blue');
  
  const checks = [
    { name: 'Markdown formatting', test: () => content.includes('# Contributing') },
    { name: 'Code examples', test: () => (content.match(/```/g) || []).length >= 20 },
    { name: 'Links', test: () => (content.match(/\[.*\]\(.*\)/g) || []).length >= 10 },
    { name: 'Headings hierarchy', test: () => content.includes('## ') && content.includes('### ') },
  ];

  checks.forEach((check) => {
    const passed = check.test();
    log(`  ${passed ? '✅' : '❌'} ${check.name}`, passed ? 'green' : 'yellow');
  });

  // Final verdict
  log('\n' + '='.repeat(70), 'cyan');
  
  const allPassed = passedCount === totalRequirements;
  const verdict = allPassed ? '✅ VALIDATION PASSED' : '⚠️  VALIDATION WITH WARNINGS';
  const verdictColor = allPassed ? 'green' : 'yellow';

  log(verdict, verdictColor);
  log('='.repeat(70) + '\n', 'cyan');

  return allPassed ? 0 : 1;
}

// Run validation
const exitCode = validateContributingMd();
process.exit(exitCode);
