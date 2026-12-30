import { test } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Markdown, notePreview, noteToMarkdown } from '../dist/index.js';
import { continueList, linkText, pastedUrl, toggleBullets, toggleMark } from '../src/lib/note.ts';

const apply = (value, edit) => value.slice(0, edit.from) + edit.text + value.slice(edit.to);
/** `[` y `]` marcan la selección; `|`, el cursor. */
function run(marked, action) {
  const caret = marked.indexOf('|');
  const start = caret >= 0 ? caret : marked.indexOf('[');
  const end = caret >= 0 ? caret : marked.indexOf(']') - 1;
  const value = marked.replace(/[[\]|]/g, '');
  const edit = action(value, start, end);
  const text = apply(value, edit);
  const { selectionStart: a, selectionEnd: b } = edit;
  return a === b
    ? `${text.slice(0, a)}|${text.slice(a)}`
    : `${text.slice(0, a)}[${text.slice(a, b)}]${text.slice(b)}`;
}
const bold = (v, s, e) => toggleMark(v, s, e, '**');
const italic = (v, s, e) => toggleMark(v, s, e, '_');
const html = (note) => renderToStaticMarkup(React.createElement(Markdown, null, noteToMarkdown(note)));

for (const [name, action, before, after] of [
  ['bold wraps the selection', bold, '[Total] $ 10', '**[Total]** $ 10'],
  ['bold toggles off', bold, '**[Total]** $ 10', '[Total] $ 10'],
  ['bold toggles off with the marks selected', bold, '[**Total**] $ 10', '[Total] $ 10'],
  ['bold leaves trailing space out', bold, '[Total ]$ 10', '**[Total]** $ 10'],
  ['bold takes the word at the caret', bold, 'Año nu|evo', 'Año **[nuevo]**'],
  ['bold with nothing to take', bold, 'a |', 'a **|**'],
  ['bold on an empty note', bold, '|', '**|**'],
  ['bold goes line by line', bold, '[- uno\n\ndos]', '[- **uno**\n\n**dos**]'],
  ['bold line by line toggles off', bold, '[- **uno**\n**dos**]', '[- uno\ndos]'],
  ['italic inside bold', italic, '**[Total]**', '**_[Total]_**'],
  ['bullets on every line', toggleBullets, '[uno\ndos]', '[- uno\n- dos]'],
  ['bullets off', toggleBullets, '[- uno\n– dos]', '[uno\ndos]'],
  ['bullets keep the caret', toggleBullets, 'uno\nd|os', 'uno\n- d|os'],
  ['bullet on an empty note', toggleBullets, '|', '- |'],
  ['bullets do not touch the line below', toggleBullets, '[uno]\ndos', '[- uno]\ndos'],
]) test(name, () => assert.equal(run(before, action), after));

test('enter continues and ends a list', () => {
  assert.equal(run('- uno|', (v, s) => continueList(v, s)), '- uno\n- |');
  assert.equal(run('– uno|', (v, s) => continueList(v, s)), '– uno\n– |');
  assert.equal(run('9. uno|', (v, s) => continueList(v, s)), '9. uno\n10. |');
  assert.equal(run('- uno\n- |', (v, s) => continueList(v, s)), '- uno\n|');
  assert.equal(continueList('hola', 4), null);
  assert.equal(continueList('-5 grados', 9), null);
});

const URL_ = 'https://a.com/x';
const link = (url) => (v, s, e) => linkText(v, s, e, url);
for (const [name, url, before, after] of [
  ['links the selection', URL_, 'pedir [turno] ya', `pedir [turno](${URL_})| ya`],
  ['leaves the trailing space out', URL_, '[turno ]ya', `[turno](${URL_})| ya`],
  ['waits for the address', '', '[turno] ya', '[turno](|) ya'],
]) test(`link: ${name}`, () => {
  const [s, e] = [before.indexOf('['), before.indexOf(']') - 1];
  const value = before.replace(/[[\]]/g, '');
  const edit = linkText(value, s, e, url);
  const text = apply(value, edit);
  assert.equal(`${text.slice(0, edit.selectionStart)}|${text.slice(edit.selectionEnd)}`, after);
});
test('link: an existing one changes its address', () => {
  const note = 've [turno](https://viejo.com) ya';
  for (const [s, e] of [[4, 9], [3, 30]]) assert.equal(apply(note, linkText(note, s, e, URL_)), `ve [turno](${URL_}) ya`);
});
test('link: nothing to link is a plain paste', () => {
  assert.equal(linkText('hola', 2, 2, URL_), null);
  assert.equal(linkText('a\nb', 0, 3, URL_), null);
  assert.equal(linkText(URL_, 0, URL_.length, 'https://b.com'), null);
});
test('link: only a lone address counts', () => {
  assert.equal(pastedUrl(' https://a.com/b\n'), 'https://a.com/b');
  assert.equal(pastedUrl('www.a.com'), 'https://www.a.com');
  assert.equal(pastedUrl('https://a.com/x_(y)'), 'https://a.com/x_%28y%29');
  for (const text of ['hola', 'ver https://a.com', 'javascript:alert(1)', '']) assert.equal(pastedUrl(text), null);
  const { from, to, text } = linkText('a [b] c', 2, 5, URL_);
  assert.equal(from + to, 7);
  assert.match(html(text), /<a [^>]*>\[b\]<\/a>/);
});

test('single line breaks survive', () => {
  assert.equal(html('CBU: 1\nAlias: a.b.c\n\nTotal $ 2 * 3 * 4'),
    '<div class="markdown"><p>CBU: 1\nAlias: a.b.c</p>\n<p>Total $ 2 * 3 * 4</p></div>');
});
test('dash lines are a list, a lone dash is not', () => {
  assert.equal(noteToMarkdown('– a\n– b'), '- a\n- b');
  assert.equal(noteToMarkdown('Listo\n– a'), 'Listo\n– a');
  assert.equal(noteToMarkdown('```\n– a\n– b\n```'), '```\n– a\n– b\n```');
});
test('text after a list is its own paragraph', () => {
  assert.match(html('- a\n- b\nTotal'), /<\/ul>\n<p>Total<\/p>/);
  assert.match(html('1. a\n2. b'), /<ol>/);
});
test('a dashed line does not turn text into a heading', () => {
  assert.match(html('Alquiler\n---\nTotal'), /<p>Alquiler<\/p>\n<hr\/>/);
});
test('links open outside and scripts do not run', () => {
  assert.match(html('https://a.com/x_y_z'), /<a href="https:\/\/a\.com\/x_y_z" target="_blank" rel="noopener noreferrer">/);
  assert.doesNotMatch(html('[x](javascript:alert(1)) <img src=x onerror=1>'), /javascript:|<img/);
});

for (const [note, expected] of [
  ['**Total** $ 10\nsegunda', 'Total $ 10'],
  ['\n  \nhola', 'hola'],
  ['# Título', 'Título'],
  ['_uno_ y *dos* y ~~tres~~ y `cuatro`', 'uno y dos y tres y cuatro'],
  ['**_ambas_**', 'ambas'],
  ['2 * 3 * 4 y a_b_c', '2 * 3 * 4 y a_b_c'],
  ['ver https://a.com/_x_/b_c_d', 'ver https://a.com/_x_/b_c_d'],
  ['**https://a.com/b**', 'https://a.com/b'],
  ['[el sitio](https://a.com/_x_)', 'el sitio'],
  ['– Gastos (“x”)', '– Gastos (“x”)'],
  ['', ''],
]) test(`preview: ${JSON.stringify(note)}`, () => assert.equal(notePreview(note), expected));
