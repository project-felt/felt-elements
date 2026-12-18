import { expect, fixture, html } from '@open-wc/testing';
import { FeltButton } from '../felt-button.js';

describe('<felt-button>', function() {
  it('upgrades', async function() {
    const element = await fixture<FeltButton>(html`<felt-button></felt-button>`);

    expect(element).to.be.an.instanceOf(FeltButton);
  });
});
