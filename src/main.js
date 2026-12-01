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

main.innerHTML = marked.parse(cv);

for (const h2 of main.querySelectorAll('h2')) {
  h2.id = slugify(h2.textContent);
  const link = document.createElement('a');
  link.href = `#${h2.id}`;
  link.textContent = h2.textContent;
  nav.append(link, ' ');
}
