/* Cloudflare Web Analytics: page views and visitor counts, no cookies, nothing personal stored.
   Site token from Cloudflare (Web Analytics > arieldahan.com > Manage site, JS snippet mode)
   Every page loads this one file, so the token only lives here. */
(function(){
  var TOKEN = '217fb912193f4deaaa29494bc1469f06';
  if (!TOKEN || location.hostname !== 'arieldahan.com') return; // skip previews and local copies
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: TOKEN }));
  document.head.appendChild(s);
})();
