import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolioData';
import {
  buildAssistantSystemInstruction,
  buildCvPlainText,
  filterProjects,
  getCategoryCounts,
} from './portfolio';

test('filterProjects filters accurately by category', () => {
  const all = filterProjects(PROJECTS, 'Semua');
  assert.equal(all.length, 8);

  const webProjects = filterProjects(PROJECTS, 'Web & Digital');
  assert.equal(webProjects.length, 2);
  assert.deepEqual(
    webProjects.map((p) => p.id),
    ['leo-pictures', 'blue-pink-shopee']
  );

  const appProjects = filterProjects(PROJECTS, 'Aplikasi');
  assert.equal(appProjects.length, 1);
  assert.equal(appProjects[0].id, 'bentuk-verse');

  const proposalProjects = filterProjects(PROJECTS, 'Proposal Bisnis');
  assert.equal(proposalProjects.length, 2);
  assert.deepEqual(
    proposalProjects.map((p) => p.id),
    ['biomare', 'saisfi']
  );

  const businessProjects = filterProjects(PROJECTS, 'Bisnis');
  assert.equal(businessProjects.length, 2);
  assert.deepEqual(
    businessProjects.map((p) => p.id),
    ['aplikasi-premium', 'nowgracestudio']
  );

  const eventProjects = filterProjects(PROJECTS, 'Event');
  assert.equal(eventProjects.length, 1);
  assert.equal(eventProjects[0].id, 'journaling-event');
});

test('filterProjects supports keyword filtering across title and summary', () => {
  const wordpressMatch = filterProjects(PROJECTS, 'Semua', 'wordpress');
  assert.equal(wordpressMatch.length, 2);
  assert.deepEqual(
    wordpressMatch.map((p) => p.id),
    ['leo-pictures', 'blue-pink-shopee']
  );

  const wadhwaniMatch = filterProjects(PROJECTS, 'Web & Digital', 'wadhwani');
  assert.equal(wadhwaniMatch.length, 1);
  assert.equal(wadhwaniMatch[0].id, 'blue-pink-shopee');

  const bluePinkUrlMatch = filterProjects(PROJECTS, 'Semua', 'bluepinkdotid.wordpress.com');
  assert.equal(bluePinkUrlMatch.length, 1);
  assert.equal(bluePinkUrlMatch[0].id, 'blue-pink-shopee');

  const nextBusinessMatch = filterProjects(PROJECTS, 'Bisnis', 'next business project');
  assert.equal(nextBusinessMatch.length, 1);
  assert.equal(nextBusinessMatch[0].id, 'nowgracestudio');

  const bpcMatch = filterProjects(PROJECTS, 'Proposal Bisnis', 'bpc ship 2026');
  assert.equal(bpcMatch.length, 1);
  assert.equal(bpcMatch[0].id, 'saisfi');

  const appInventorMatch = filterProjects(PROJECTS, 'Semua', 'MIT App Inventor');
  assert.equal(appInventorMatch.length, 1);
  assert.equal(appInventorMatch[0].id, 'bentuk-verse');

  const respondenMatch = filterProjects(PROJECTS, 'Aplikasi', '45 responden');
  assert.equal(respondenMatch.length, 1);
  assert.equal(respondenMatch[0].id, 'bentuk-verse');

  const gracebuyMatch = filterProjects(PROJECTS, 'Bisnis', 'gracebuy store');
  assert.equal(gracebuyMatch.length, 1);
  assert.equal(gracebuyMatch[0].id, 'aplikasi-premium');

  const waMatch = filterProjects(PROJECTS, 'Semua', '081220006035');
  assert.equal(waMatch.length, 1);
  assert.equal(waMatch[0].id, 'aplikasi-premium');

  const nowgraceCreditMatch = filterProjects(PROJECTS, 'Event', 'by nowgrace studio');
  assert.equal(nowgraceCreditMatch.length, 1);
  assert.equal(nowgraceCreditMatch[0].id, 'journaling-event');
});

test('getCategoryCounts totals match project count', () => {
  const counts = getCategoryCounts(PROJECTS);
  assert.equal(counts.Semua, 8);
  assert.equal(
    counts.Aplikasi +
      counts['Web & Digital'] +
      counts['Proposal Bisnis'] +
      counts.Bisnis +
      counts.Event,
    8
  );
});

test('buildCvPlainText includes core facts and avoids fabricated awards', () => {
  const cv = buildCvPlainText();
  assert.ok(cv.includes('NAURAH SALWAA'));
  assert.ok(cv.includes('Institut Informatika Bisnis Darmajaya'));
  assert.ok(cv.includes('laurathird28@gmail.com'));
  assert.ok(cv.includes('Aplikasi Bentuk Verse'));
  assert.ok(cv.includes('MIT App Inventor'));
  assert.ok(cv.includes('Ketua Tim (NPM 2512140073)'));
  assert.ok(cv.includes('94,48%'));
  assert.ok(cv.includes('45 responden'));
  assert.ok(cv.includes('Bisnis Undangan Digital Saisfi'));
  assert.ok(cv.includes('Lomba BPC Ship 2026'));
  assert.ok(cv.includes('Gracebuy Store'));
  assert.ok(cv.includes('081220006035'));
  assert.ok(cv.includes('Nowgracestudio'));
  assert.ok(cv.includes('Next Business Project'));
  assert.ok(cv.includes('Event Journaling'));
  assert.ok(cv.includes('Dokumentasi Project & Humas'));
  assert.ok(cv.includes('Belum dicantumkan pada brief'));
  assert.ok(cv.includes('BentukVerse, Gracebuy Store (Bisnis Aplikasi Premium), dan Blue & Pink'));
  assert.ok(cv.includes('Wadhwani Foundation'));
  assert.ok(cv.includes('77,77%'));
  assert.ok(cv.includes('bluepinkdotid.wordpress.com'));
  assert.ok(cv.includes('Public Speaking'));
  assert.ok(cv.includes('Konten Vlog'));
  assert.ok(cv.includes('Trend Transisi Video'));
  assert.ok(cv.includes('Flyer Base Canva'));
});

test('buildAssistantSystemInstruction contains strict anti-fabrication instructions', () => {
  const prompt = buildAssistantSystemInstruction();
  assert.ok(prompt.includes('DILARANG KERAS mengarang'));
  assert.ok(prompt.includes('MIT App Inventor'));
  assert.ok(prompt.includes('Bentuk Management'));
  assert.ok(prompt.includes('94,48%'));
  assert.ok(prompt.includes('UKM Assalam'));
  assert.ok(prompt.includes('HIPMI PT Darmajaya'));
  assert.ok(prompt.includes('journaling, lifestyle, dan vlog'));
  assert.ok(prompt.includes('Bisnis Undangan Digital Saisfi'));
  assert.ok(prompt.includes('Nowgracestudio'));
  assert.ok(prompt.includes('Next Business Project'));
  assert.ok(prompt.includes('Gracebuy Store'));
  assert.ok(prompt.includes('081220006035'));
  assert.ok(prompt.includes('Bisnis Aplikasi Premium'));
  assert.ok(prompt.includes('Dokumentasi Project & Humas'));
  assert.ok(prompt.includes('https://bluepinkdotid.wordpress.com/'));
  assert.ok(prompt.includes('77,77%'));
  assert.ok(prompt.includes('Public Speaking'));
  assert.ok(prompt.includes('Konten Vlog'));
  assert.ok(prompt.includes('Trend Transisi Video'));
  assert.ok(prompt.includes('Flyer Base Canva'));
  assert.ok(!prompt.includes('Detail lanjutan belum bisa dijelaskan saat ini'));
  assert.ok(prompt.includes('laurathird28@gmail.com'));
});
