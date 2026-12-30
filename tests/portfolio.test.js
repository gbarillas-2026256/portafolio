import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { CONTACT, PROJECTS, CERTIFICATIONS, PORTFOLIO_DATA } from '../src/data/portfolioData.js';
import { NAV_TABS, VALID_TABS } from '../src/data/navigation.js';

const publicRoot = new URL('../public/', import.meta.url);

function assertPublicFile(relativePath) {
  let directory = publicRoot;
  const parts = relativePath.replace(/^\.\//, '').split('/');
  for (const [index, part] of parts.entries()) {
    assert.ok(readdirSync(directory).includes(part), `Recurso ausente o con mayúsculas incorrectas: ${relativePath}`);
    directory = new URL(part + (index < parts.length - 1 ? '/' : ''), directory);
  }
}

test('los identificadores de navegación son únicos y tienen traducción', () => {
  assert.equal(new Set(VALID_TABS).size, VALID_TABS.length);
  for (const tab of NAV_TABS) {
    for (const lang of ['es', 'en']) assert.ok(PORTFOLIO_DATA[lang].nav[tab.labelKey]);
  }
});

test('proyectos y certificaciones tienen identificadores únicos y recursos locales', () => {
  for (const items of [PROJECTS, CERTIFICATIONS]) {
    assert.equal(new Set(items.map((item) => item.id)).size, items.length);
  }
  for (const project of PROJECTS) {
    assert.ok(project.images.length > 0, project.id);
    for (const image of project.images) assertPublicFile(image.src);
    for (const field of ['title', 'subtitle', 'summary', 'problem', 'solution', 'highlights']) {
      for (const lang of ['es', 'en']) assert.ok(project[field][lang], project.id + ': ' + field + ':' + lang);
    }
  }
  for (const cert of CERTIFICATIONS) assertPublicFile(cert.pdf);
  for (const pdf of Object.values(CONTACT.cvPdf)) assertPublicFile(pdf);
  assertPublicFile('./images/brand/og-card-portafolio.jpg');
  for (const name of ['nerv-header', 'magi-footer']) {
    assertPublicFile('./images/brand/' + name + '-still.png');
    assertPublicFile('./images/brand/' + name + '.gif');
  }
});

test('los enlaces de contacto coinciden con el correo y el número mostrado', () => {
  const number = CONTACT.whatsappDisplay.replace(/\D/g, '');
  for (const lang of ['es', 'en']) {
    assert.equal(new URL(CONTACT.whatsappUrl[lang]).pathname, '/' + number);
    assert.equal(new URL(CONTACT.gmailUrl[lang]).searchParams.get('to'), CONTACT.email);
    assert.equal(new URL(CONTACT.mailtoUrl[lang]).pathname, CONTACT.email);
  }
});

test('la guía pública enlaza al repositorio del CV indicado en los proyectos', () => {
  const cv = PROJECTS.find((project) => project.id === 'cv-interactivo');
  const guide = readFileSync(new URL('llms.txt', publicRoot), 'utf8');
  assert.ok(cv && guide.includes(cv.repoUrl));
});
