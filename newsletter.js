/* Newsletter signup (Kit, kit.com). Draws the signup box into any element with class "signup".
   Kit form 10292427 and its three topic tags are filled in below, so every signup box on the site starts working.
   FORM_ID: the number in the form's embed code (app.kit.com/forms/FORM_ID/subscriptions).
   TAGS: the tag ID Kit gives each topic. TAG_FIELD: the checkbox name Kit's embed code uses. */
(function(){
  var KIT = {
    FORM_ID: '10292427',
    TAG_FIELD: 'tags[]',
    TAGS: { apps: '26963764', blog: '26963769', games: '26963771' }
  };
  var TOPICS = [
    { key: 'apps',  label: 'New apps and tools' },
    { key: 'blog',  label: 'Blog posts' },
    { key: 'games', label: 'Learning games' }
  ];
  var ready = !!KIT.FORM_ID && TOPICS.every(function(t){ return KIT.TAGS[t.key]; });
  var boxes = document.querySelectorAll('.signup');
  if (!boxes.length) return;

  // Kit sends people here right after they submit (form redirect: newsletter.html?subscribed=1)
  var justJoined = /[?&]subscribed=1/.test(location.search);
  // ...and here again once they've clicked the confirm link (newsletter.html?confirmed=1)
  var confirmed = /[?&]confirmed=1/.test(location.search);

  Array.prototype.forEach.call(boxes, function(box, n){
    var id = 'nl' + n;
    if (confirmed) {
      box.innerHTML = '<div class="done"><h3>You\'re on the list</h3><p>Thanks for signing up. The next email will be about whatever you ticked.</p></div>';
      return;
    }
    if (justJoined) {
      box.innerHTML = '<div class="done"><h3>Nearly there</h3><p>Check your inbox for a confirmation email from me and click the link in it. Updates start once you\'ve clicked it.</p></div>';
      return;
    }
    var heading = box.getAttribute('data-heading') || 'Get updates by email';
    box.innerHTML =
      '<form class="fb nl" method="post" action="https://app.kit.com/forms/' + KIT.FORM_ID + '/subscriptions" novalidate>' +
        '<h2>' + heading + '</h2>' +
        '<p>I email when something new goes up. Pick what you want to hear about.</p>' +
        '<fieldset class="opts"><legend class="sr">Topics</legend>' +
          TOPICS.map(function(t){
            return '<label><input type="checkbox" name="' + KIT.TAG_FIELD + '" value="' + (KIT.TAGS[t.key] || t.key) + '" data-topic> ' + t.label + '</label>';
          }).join('') +
          '<label class="all"><input type="checkbox" data-all> All of it</label>' +
        '</fieldset>' +
        '<div class="row1"><label for="' + id + '-email" class="sr">Your email</label>' +
        '<input id="' + id + '-email" type="email" name="email_address" placeholder="you@school.org" autocomplete="email" required>' +
        '<button type="submit">Sign me up</button></div>' +
        '<p class="err" role="alert" tabindex="-1" hidden></p>' +
        '<p class="small">Sent through Kit. You\'ll only hear from me when something new is up, and you can unsubscribe from any email.</p>' +
      '</form>';

    var f = box.querySelector('form'),
        all = f.querySelector('[data-all]'),
        topics = f.querySelectorAll('[data-topic]'),
        err = f.querySelector('.err');
    function each(fn){ Array.prototype.forEach.call(topics, fn); }
    function show(msg){ err.textContent = msg; err.hidden = false; err.focus(); }
    all.addEventListener('change', function(){ each(function(c){ c.checked = all.checked; }); });
    each(function(c){ c.addEventListener('change', function(){
      all.checked = Array.prototype.every.call(topics, function(x){ return x.checked; });
    }); });
    f.addEventListener('submit', function(e){
      err.hidden = true;
      var email = f.querySelector('input[type=email]');
      if (!Array.prototype.some.call(topics, function(c){ return c.checked; })) { e.preventDefault(); show('Pick at least one topic, or tick All of it.'); return; }
      if (!email.checkValidity()) { e.preventDefault(); show('That email doesn\'t look right. Have another look?'); return; }
      if (!ready) { e.preventDefault(); show('The signup isn\'t switched on yet. Email hello@arieldahan.com and I\'ll add you by hand.'); }
    });
  });
})();
