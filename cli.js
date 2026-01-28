#!/usr/bin/env node
/**
 * x-mastery CLI
 * Display X Algorithm best practices
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const args = process.argv.slice(2);
const command = args[0] || 'help';

const skillPath = join(__dirname, 'SKILL.md');
const content = readFileSync(skillPath, 'utf-8');

// Extract sections from SKILL.md
function getSection(name) {
  const regex = new RegExp(`## ${name}[\\s\\S]*?(?=\\n## |$)`, 'i');
  const match = content.match(regex);
  return match ? match[0].trim() : null;
}

const commands = {
  help: () => {
    console.log(`
x-mastery - X (Twitter) Algorithm Mastery

Usage: x-mastery <command>

Commands:
  rules      Show the 10 commandments
  weights    Show engagement weight multipliers  
  posting    Show posting strategy & timing
  threads    Show thread optimization tips
  hooks      Show viral hook patterns
  death      Show what kills your reach
  shadowban  Show shadowban detection & recovery
  growth     Show growth tactics by stage
  checklist  Show pre/post posting checklist
  full       Show full guide

Examples:
  npx x-mastery rules
  npx x-mastery hooks
  npx x-mastery checklist
`);
  },

  rules: () => {
    console.log(getSection('TL;DR - The 10 Commandments'));
  },

  weights: () => {
    console.log(getSection('How The Algorithm Actually Works'));
  },

  posting: () => {
    console.log(getSection('Posting Strategy'));
  },

  threads: () => {
    console.log(getSection('Thread Optimization'));
  },

  hooks: () => {
    console.log(getSection('X Articles \\(Long-form\\)'));
  },

  death: () => {
    console.log(getSection('What KILLS Your Reach'));
  },

  shadowban: () => {
    const death = getSection('What KILLS Your Reach');
    const shadowPart = death?.split('### Shadowban Indicators')[1];
    if (shadowPart) {
      console.log('### Shadowban Indicators' + shadowPart.split('---')[0]);
    }
  },

  growth: () => {
    console.log(getSection('Growth Tactics'));
  },

  checklist: () => {
    console.log(getSection('Quick Checklist'));
  },

  full: () => {
    console.log(content);
  }
};

if (commands[command]) {
  commands[command]();
} else {
  console.log(`Unknown command: ${command}`);
  commands.help();
}
