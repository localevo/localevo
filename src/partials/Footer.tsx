/*
 * Theme design and code copyright © Ixartz and CreativeDesignsGuru.
 * Distributed by ThemeWagon. Licensed under the MIT License.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import { Section } from 'astro-boilerplate-components';

const Footer = () => (
  <Section>
    <footer className="text-sm">
      <p className="border-t border-gray-600 pt-5">
        © Localevo SRL 2026 | CUI: 55406597 | Petroșani, Hunedoara
      </p>
      <p>
        <a className="hover:underline" href="/politica-confidentialitate/">
          Politica de Confidențialitate
        </a>
        {' | '}
        <a className="hover:underline" href="/politica-de-cookies/">
          Politica de Cookies
        </a>
      </p>
    </footer>
  </Section>
);

export { Footer };
