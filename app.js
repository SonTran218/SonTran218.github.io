/* Interaction only. Edit index.html for your profile, and publications.js for papers. */
'use strict';

const SVG_NAMESPACE = 'http://www.w3.org/2000/svg';
function drawPoint(svg, x, y, color) {
  const point = document.createElementNS(SVG_NAMESPACE, 'circle');
  point.setAttribute('cx', x);
  point.setAttribute('cy', y);
  point.setAttribute('r', '3.3');
  point.setAttribute('fill', color);
  point.setAttribute('opacity', '.85');
  svg.append(point);
}

function renderPoints() {
  const independent = document.querySelector('#independent');
  const repulsive = document.querySelector('#repulsive');
  independent.replaceChildren();
  repulsive.replaceChildren();
  for (let i = 0; i < 42; i++) {
    drawPoint(independent, 9 + Math.random() * 192, 9 + Math.random() * 222, '#597285');
  }
  // Best-candidate spacing is an illustration, not a determinantal point process.
  const points = [];
  for (let i = 0; i < 42; i++) {
    let best;
    let bestScore = -1;
    for (let candidateIndex = 0; candidateIndex < 70; candidateIndex++) {
      const candidate = [9 + Math.random() * 192, 9 + Math.random() * 222];
      const score = points.length
        ? Math.min(...points.map(point => (point[0] - candidate[0]) ** 2 + (point[1] - candidate[1]) ** 2))
        : 1;
      if (score > bestScore) { best = candidate; bestScore = score; }
    }
    points.push(best);
    drawPoint(repulsive, ...best, '#176b64');
  }
}

function textElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function externalLink(url, label, className) {
  // Paper data is treated as text, never inserted as executable HTML.
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const link = textElement('a', className, label);
    link.href = parsed.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  } catch { return null; }
}

function renderPublications() {
  const data = window.PUBLICATIONS;
  if (!Array.isArray(data) || !data.length) return;
  const list = document.querySelector('#paper-list');
  const fragment = document.createDocumentFragment();
  data.forEach(paper => {
    const article = document.createElement('article');
    article.className = 'paper';
    article.dataset.topic = paper.topic;
    article.append(textElement('div', 'paper-year', paper.year));
    const content = document.createElement('div');
    content.append(textElement('span', 'paper-type', paper.type));
    const title = document.createElement('h3');
    const titleLink = externalLink(paper.url, paper.title, '');
    if (titleLink) title.append(titleLink);
    else title.textContent = paper.title;
    content.append(title, textElement('p', 'paper-authors', `With ${paper.authors}`));
    if (paper.summary) content.append(textElement('p', 'paper-summary', paper.summary));
    article.append(content);
    const readLink = externalLink(paper.url, paper.linkLabel || 'Paper', 'paper-link');
    if (readLink) {
      readLink.setAttribute('aria-label', `Read ${paper.title}`);
      article.append(readLink);
    }
    fragment.append(article);
  });
  list.replaceChildren(fragment);
  document.querySelector('.filters').hidden = false;
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const papers = [...list.querySelectorAll('.paper')];
  function filterPapers(selected) {
    let count = 0;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selected)));
    papers.forEach(paper => {
      paper.hidden = selected !== 'all' && paper.dataset.topic !== selected;
      if (!paper.hidden) count++;
    });
    document.querySelector('.filter-count').textContent = `Showing ${count} ${count === 1 ? 'work' : 'works'}`;
  }
  buttons.forEach(button => button.addEventListener('click', () => filterPapers(button.dataset.filter)));
  filterPapers('all');
}

renderPublications();
renderPoints();
document.querySelector('#resample').addEventListener('click', renderPoints);
