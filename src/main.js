import '/styles/main.css';
import { marked } from 'marked';
import cv from '../content/cv.md?raw';

const slugify = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ł/g, 'l')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const main = document.querySelector('main');
const nav = document.querySelector('header nav');

const source = document.createElement('div');
source.innerHTML = marked.parse(cv);

// Builds a two-column row: label on the left, content on the right.
const makeSection = (label) => {
  const section = document.createElement('section');
  section.className = 'row';
  const body = document.createElement('div');
  body.className = 'row-body';
  if (label) section.append(label);
  else section.append(document.createElement('div'));
  section.append(body);
  return { section, body };
};

// Content before the first h2: the first paragraph becomes the headline,
// the rest becomes an unlabelled intro row.
const nodes = [...source.children];
const firstH2 = nodes.findIndex((n) => n.tagName === 'H2');
const intro = firstH2 === -1 ? nodes : nodes.slice(0, firstH2);
const rest = firstH2 === -1 ? [] : nodes.slice(firstH2);

if (intro.length) {
  const [lead, ...others] = intro;
  const hero = document.createElement('p');
  hero.className = 'hero';
  hero.textContent = lead.textContent;
  main.append(hero);
  if (others.length) {
    const { section, body } = makeSection(null);
    section.classList.add('intro');
    body.append(...others);
    main.append(section);
  }
}

let current = null;
for (const node of rest) {
  if (node.tagName === 'H2') {
    node.id = slugify(node.textContent);
    current = makeSection(node);
    main.append(current.section);

    const link = document.createElement('a');
    link.href = `#${node.id}`;
    link.textContent = node.textContent;
    nav.append(link);
  } else {
    current.body.append(node);
  }
}
