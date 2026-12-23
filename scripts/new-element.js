import { access, mkdir, writeFile } from 'node:fs/promises';
import { constants } from 'node:fs';
import { basename, join } from 'node:path';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const elementNamePattern = /^felt-[a-z0-9]+(?:-[a-z0-9]+)*$/;

function classNameFromElementName(elementName) {
  return elementName
      .split('-')
      .map(part => part[0].toUpperCase() + part.slice(1))
      .join('');
}

async function directoryExists(directory) {
  try {
    await access(directory, constants.F_OK);
    return true;
  } catch {
    return false;
  }
}

async function getElementName() {
  const [, , providedName] = process.argv;
  if (providedName) {
    return providedName.trim();
  }

  const readline = createInterface({ input, output });
  const name = (await readline.question('Element name (for example, felt-button): ')).trim();
  readline.close();
  return name;
}

async function main() {
  const elementName = await getElementName();
  if (!elementNamePattern.test(elementName)) {
    throw new Error(
      'Element names must start with "felt-" and use lowercase letters, numbers, and hyphens.');
  }

  const elementDirectory = join('elements', elementName);
  if (await directoryExists(elementDirectory)) {
    throw new Error(`${elementDirectory} already exists.`);
  }

  const className = classNameFromElementName(elementName);
  await mkdir(join(elementDirectory, 'test'), { recursive: true });
  await mkdir(join(elementDirectory, 'demo'), { recursive: true });

  await Promise.all([
    writeFile(join(elementDirectory, `${elementName}.ts`), `import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators/custom-element.js';

@customElement('${elementName}')
export class ${className} extends LitElement {
  render() {
    return html\`<slot></slot>\`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    '${elementName}': ${className};
  }
}
`),
    writeFile(join(elementDirectory, 'test', `${elementName}.spec.ts`), `import { expect, fixture, html } from '@open-wc/testing';
import { ${className} } from '../${elementName}.js';

describe('<${elementName}>', function() {
  it('upgrades', async function() {
    const element = await fixture<${className}>(html\`<${elementName}></${elementName}>\`);

    expect(element).to.be.an.instanceOf(${className});
  });
});
`),
    writeFile(join(elementDirectory, 'demo', 'index.html'), `<${elementName}>
  ${className}
</${elementName}>

<script type="module">
  import '../${elementName}.js';
</script>

<style>
  ${elementName} {
    margin: 1em;
  }
</style>
`),
  ]);

  process.stdout.write(`Created ${basename(elementDirectory)} in ${elementDirectory}.\n`);
}

main().catch(error => {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
});
