// utils/polyfills.js
// Polyfill for CustomEvent (required by Clerk in React Native)
if (typeof global.CustomEvent === 'undefined') {
  global.CustomEvent = function CustomEvent(event, params) {
    params = params || { bubbles: false, cancelable: false, detail: undefined };
    
    // Create a simple event object
    const evt = {
      type: event,
      bubbles: params.bubbles,
      cancelable: params.cancelable,
      detail: params.detail,
      preventDefault: function() {},
      stopPropagation: function() {},
    };
    
    return evt;
  };
}

// Polyfill for other web APIs if needed
if (typeof global.Event === 'undefined') {
  global.Event = function Event(type, params) {
    return {
      type,
      bubbles: params?.bubbles || false,
      cancelable: params?.cancelable || false,
      preventDefault: function() {},
      stopPropagation: function() {},
    };
  };
}
