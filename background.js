// Intercept all requests to TopGear domains and append NOREDIRECT=true
browser.webRequest.onBeforeRequest.addListener(
  (details) => {
    try {
      let url = new URL(details.url);
      
      // If already has the parameter, do nothing
      if (url.searchParams.get("NOREDIRECT") === "true") {
        return {};
      }

      // Append the parameter
      url.searchParams.set("NOREDIRECT", "true");
      console.log("Redirecting:", details.url, "->", url.toString());
      
      return { redirectUrl: url.toString() };
    } catch (e) {
      console.error("Redirect error:", e);
      return {};
    }
  },
  { 
    urls: [
      "*://*.topgear.com/*", 
      "*://*.topgearitalia.com/*", 
      "*://*.topgear.it/*",
      "*://*.topgear.es/*",
      "*://*.topgear.fr/*"
    ] 
  },
  ["blocking"]
);

// Force CORS headers to allow cross-origin image loading
browser.webRequest.onHeadersReceived.addListener(
  (details) => {
    let headers = details.responseHeaders || [];
    
    // Remove existing CORS headers if any
    headers = headers.filter(h => h.name.toLowerCase() !== 'access-control-allow-origin');
    
    // Add open CORS header
    headers.push({
      name: "Access-Control-Allow-Origin",
      value: "*"
    });

    return { responseHeaders: headers };
  },
  { 
    urls: [
      "*://*.topgear.com/*", 
      "*://*.topgearitalia.com/*", 
      "*://*.topgear.it/*"
    ] 
  },
  ["blocking", "responseHeaders"]
);

console.log("TopGear Global Enforcer (Ultra) Loaded");
