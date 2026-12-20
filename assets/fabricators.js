(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const drawings = {
    pdf: 'I have a PDF drawing I can send.',
    sketch: 'I have a rough sketch with dimensions.',
    sample: 'I have a part you can measure.',
    none: 'I don’t have a drawing yet. What dimensions do you need?'
  };
  function render() {
    const n = byId('quantity').value;
    const material = byId('metal').value;
    const gauge = byId('gauge').value;
    const part = n === '1' ? 'bracket' : 'brackets';
    const stock = [gauge, material].filter(Boolean).join(' ');
    const spec = material ? ' in ' + stock : (gauge ? ' in ' + gauge + ' sheet' : '');
    const missing = [!material && 'material', !gauge && 'thickness'].filter(Boolean).join(' and ');
    const advice = missing ? ' Could you advise on ' + missing + '?' : '';
    byId('subject').textContent = 'Quote request for ' + n + ' ' + part;
    byId('body-copy').textContent = 'Could you price ' + n + ' folded ' + part + spec + '?' + advice + ' ' +
      drawings[byId('drawing').value] + ' What’s your lead time for delivery to Falkirk?';
  }
  const choices = byId('choices');
  choices.addEventListener('change', render);
  choices.addEventListener('change', () => {
    // Only log that the example was tried. A sample is never an enquiry.
    if (typeof window.gtag === 'function' && localStorage.getItem('kiln_code_analytics_consent') === 'granted') {
      window.gtag('event', 'workshop_demo_used');
    }
  }, {once:true});
  render();
  choices.hidden = false;
  byId('tip').textContent = 'Change any answer to see the sample email update. This demo sends nothing.';
})();
