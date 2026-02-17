// Zoho SalesIQ Chat Initialization with better timing
window.$zoho = window.$zoho || {};
window.$zoho.salesiq = window.$zoho.salesiq || { ready: function() {} };

const originalReady = window.$zoho.salesiq.ready;

// Override ready to auto-show chat
window.$zoho.salesiq.ready = function() {
  if (typeof originalReady === 'function') {
    originalReady.call(this);
  }


  // Auto-show chat after 3 seconds
  setTimeout(function() {
    try {
      // Ensure Zoho is loaded
      if (window.$zoho && 
          window.$zoho.salesiq && 
          typeof window.$zoho.salesiq.floatwindow === 'object') {
        
        // Try to show the chat
        if (typeof window.$zoho.salesiq.floatwindow.visible === 'function') {
          window.$zoho.salesiq.floatwindow.visible(true);
        }
      }
    } catch (e) {
      console.log('Chat visibility control skipped:', e.message);
    }
  }, 3000);
};

// Also wait for when Zoho script fully initializes
function waitForZoho() {
  if (window.$zoho && 
      window.$zoho.salesiq && 
      window.$zoho.salesiq.chatwindow) {
  } else {
    setTimeout(waitForZoho, 100);
  }
}
