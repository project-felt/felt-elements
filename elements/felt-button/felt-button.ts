import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators/custom-element.js';

/**
 * Provides the initial Felt button component for validating component-library
 * integration and documentation.
 *
 * Use this element when an action needs Felt button presentation. Consumers
 * MUST provide accessible text or equivalent naming content through the
 * default slot.
 *
 * @summary Provides a Felt button component for labelled actions.
 */
@customElement('felt-button')
export class FeltButton extends LitElement {
  render() {
    return html`
      <!-- Accessible text or content that names the button. -->
      <slot></slot>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'felt-button': FeltButton;
  }
}
