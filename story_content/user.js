window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script2 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script3 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script4 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script5 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script6 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script7 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script8 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script9 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script10 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script11 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script12 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script13 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script14 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script15 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script16 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script17 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script18 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script19 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script20 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script21 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script22 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script23 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script24 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script25 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script26 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script27 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script28 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script29 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script30 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script31 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script32 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script33 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script34 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script35 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script36 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script37 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script38 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script39 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script40 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script41 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script42 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script43 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script44 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script45 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script46 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script47 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script48 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script49 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script50 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script51 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script52 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script53 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script54 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script55 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script56 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script57 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script58 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script59 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script60 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script61 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script62 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script63 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script64 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script65 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script66 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script67 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script68 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script69 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script70 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script71 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script72 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script73 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script74 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script75 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script76 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script77 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script78 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script79 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script80 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script81 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script82 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script83 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script84 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script85 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script86 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script87 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script88 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script89 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script90 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script91 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script92 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script93 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script94 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script95 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script96 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script97 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script98 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script99 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script100 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script101 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script102 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script103 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script104 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script105 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script106 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script107 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script108 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script109 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script110 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script111 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script112 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script113 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script114 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script115 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script116 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script117 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script118 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script119 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script120 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script121 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script122 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script123 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script124 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script125 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script126 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

window.Script127 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script128 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script129 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script130 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script131 = function()
{
  (function () {
  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function burst() {
    // one nice burst
    confetti({
      particleCount: 140,
      spread: 70,
      startVelocity: 45,
      gravity: 0.9,
      origin: { y: 0.6 }
    });
  }

  if (window.confetti) { burst(); }
  else { loadScript(cdn, burst); }
})();
}

window.Script132 = function()
{
  (function () {
  var player = GetPlayer();
  if (player.GetVar("ConfettiDone")) { 
    return; // already done, skip
  }
  player.SetVar("ConfettiDone", true);

  var cdn = "https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js";

  function loadScript(src, done) {
    var s = document.createElement("script");
    s.src = src; s.async = true;
    s.onload = done; s.onerror = done;
    document.head.appendChild(s);
  }

  function party() {
    var duration = 2000; // ms
    var end = Date.now() + duration;

    (function frame() {
      confetti({ particleCount: 8, angle: 60, spread: 55, origin: { x: 0 } });
      confetti({ particleCount: 8, angle: 120, spread: 55, origin: { x: 1 } });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }

  if (window.confetti) { party(); }
  else { loadScript(cdn, party); }
})();

}

};
