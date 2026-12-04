/* Cloudflare Web Analytics: page views and visitor counts, no cookies, nothing personal stored.
   Paste the site token from Cloudflare (Analytics & Logs > Web Analytics > arieldahan.com > Manage site)
   between the quotes below. Every page loads this one file, so the token only goes in here. */
(function(){
  var TOKEN = '';
  if (!TOKEN || location.hostname !== 'arieldahan.com') return; // skip previews and local copies
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: TOKEN }));
  document.head.appendChild(s);
})();
