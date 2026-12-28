import './style.css';

const app = document.querySelector('#app');
const urlParams = new URLSearchParams(window.location.search);
const isDevMode = urlParams.get('mode') === 'shell' || urlParams.get('dev') === 'true';


const view = isDevMode ? import('./terminal/terminal-app.js') : import('./gui/gui-app.js');
view.then(module => module.mount(app)).catch(error => {
  console.error(error);
  app.insertAdjacentHTML('afterbegin', '<p>Portfolio unavailable. <a href="">Retry</a></p>');
});

// Initialize Background Effect
import('./effects/network-graph.js').then(module => {
  module.init(document.querySelector('#bg-canvas'));
});
