(function () {
  'use strict';
  const state = document.getElementById('script-state');
  const button = document.getElementById('run');
  const results = document.getElementById('results');
  if (!state || !button || !results) return;
  state.textContent = 'PASS: GitHub JavaScript loaded and executed in ' + location.origin;
  state.style.color = '#176b38';
  button.disabled = false;
  async function run() {
    button.disabled = true;
    results.replaceChildren();
    for (const path of ['/api/info', '/api/status', '/api/sensors']) {
      const section = document.createElement('section');
      const heading = document.createElement('strong');
      const output = document.createElement('pre');
      heading.textContent = path + ' — testing';
      section.append(heading, output);
      results.append(section);
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 12000);
      try {
        const response = await fetch(path, {cache:'no-store', signal:controller.signal, credentials:'same-origin'});
        const raw = await response.text();
        if (!response.ok) throw new Error('HTTP ' + response.status + ': ' + raw.slice(0,300));
        const data = JSON.parse(raw);
        if (!data || typeof data !== 'object') throw new Error('Expected a JSON object');
        heading.textContent = path + ' — PASS (HTTP ' + response.status + ', JSON)';
        heading.style.color = '#176b38';
        output.textContent = JSON.stringify(data,null,2);
      } catch (err) {
        heading.textContent = path + ' — FAIL';
        heading.style.color = '#a33b20';
        output.textContent = String(err);
      } finally { clearTimeout(timer); }
    }
    button.disabled = false;
  }
  button.addEventListener('click',run);
})();
