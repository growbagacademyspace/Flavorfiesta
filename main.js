import { router } from './router.js';

window.addEventListener('hashchange', router);

// Execute router immediately as the module loads deferred (DOM is ready)
router();
