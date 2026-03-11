const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const files = fs.readdirSync(path.join(__dirname, '..', 'src', 'app')).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'src', 'app', file), 'utf8');
  const $ = cheerio.load(html);

  // Extract the contents of the body tag
  let bodyContent = $('body').html();

  if (bodyContent) {
    // Basic JSX transformations
    bodyContent = bodyContent
      .replace(/class=/g, 'className=')
      .replace(/for=/g, 'htmlFor=')
      .replace(/tabindex=/g, 'tabIndex=')
      .replace(/viewbox=/g, 'viewBox=')
      .replace(/stroke-width=/g, 'strokeWidth=')
      .replace(/stroke-linecap=/g, 'strokeLinecap=')
      .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
      .replace(/fill-rule=/g, 'fillRule=')
      .replace(/clip-rule=/g, 'clipRule=')
      .replace(/clip-path=/g, 'clipPath=')
      .replace(/<!--[\s\S]*?-->/g, '') // Remove HTML comments
      // Self-close tags like <input>, <img>, <br>, <hr>
      .replace(/<input([^>]*?)>/g, (match, p1) => `<input${p1} />`)
      .replace(/<img([^>]*?)>/g, (match, p1) => `<img${p1} />`)
      .replace(/<br([^>]*?)>/g, (match, p1) => `<br${p1} />`)
      .replace(/<hr([^>]*?)>/g, (match, p1) => `<hr${p1} />`)
      .replace(/<path([^>]*?)>/g, (match, p1) => `<path${p1} />`)
      .replace(/<rect([^>]*?)>/g, (match, p1) => `<rect${p1} />`)
      .replace(/<circle([^>]*?)>/g, (match, p1) => `<circle${p1} />`)
      .replace(/<line([^>]*?)>/g, (match, p1) => `<line${p1} />`)
      .replace(/<polygon([^>]*?)>/g, (match, p1) => `<polygon${p1} />`)
      .replace(/<polyline([^>]*?)>/g, (match, p1) => `<polyline${p1} />`);

    const componentName = file.replace('.html', '').replace(/[^a-zA-Z0-9]/g, '');
    const tsxContent = `
import React from 'react';
import Link from 'next/link';

export default function ${componentName}() {
  return (
    <>
      ${bodyContent}
    </>
  );
}
`;

    // Format output a bit better manually, or simply trust Prettier later

    fs.writeFileSync(path.join(__dirname, '..', 'src', 'app', file.replace('.html', '.tsx')), tsxContent);
    fs.unlinkSync(path.join(__dirname, '..', 'src', 'app', file)); // delete HTML file
  }
});
