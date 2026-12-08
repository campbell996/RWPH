// ==UserScript==
// @name         RWPH PDA Independent Permissions Test (Temporary)
// @namespace    RankedWarPayoutHelper.PDAIndependent.permissions
// @version      1.0.0
// @description  Temporary execution diagnostic. No API calls, storage writes or payment actions.
// @match        https://www.torn.com/*
// @match        https://torn.com/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_openInTab
// @grant        GM_download
// @connect      api.torn.com
// @connect      rwph-backend.rankedwarpayouthelper.workers.dev
// @run-at       document-end
// ==/UserScript==
(function () {
  'use strict';
  var kind = 'permissions';
  var id = 'rwph-independent-probe-' + kind;
  function count(selector) { try { return document.querySelectorAll(selector).length; } catch (e) { return -1; } }
  function report() {
    var current = document.getElementById('rw-payout-launcher');
    var rect = current ? current.getBoundingClientRect() : null;
    var boot = window.__rwphStartupV1671;
    var viewport = window.visualViewport;
    return [
      'RWPH PDA independent test: ' + kind,
      'JavaScript executed: YES',
      'Frame: ' + (window.top === window ? 'top' : 'child'),
      'Page: ' + (/^\/(?:factions|faction)\.php\/?$/i.test(location.pathname) ? 'faction' : 'other'),
      'Document: ' + document.readyState,
      'Viewport: ' + window.innerWidth + ' x ' + window.innerHeight,
      'Visual viewport: ' + (viewport ? Math.round(viewport.width) + ' x ' + Math.round(viewport.height) : 'unavailable'),
      'GM_getValue: ' + typeof GM_getValue,
      'GM_setValue: ' + typeof GM_setValue,
      'GM_xmlhttpRequest: ' + typeof GM_xmlhttpRequest,
      'GM_download: ' + typeof GM_download,
      'GM_openInTab: ' + typeof GM_openInTab,
      'PDA_httpGet: ' + typeof PDA_httpGet,
      'PDA_storage: ' + typeof PDA_storage,
      'Flutter bridge: ' + !!window.flutter_inappwebview,
      'Native links-top-wrap: ' + count('.links-top-wrap,[class*="linksTopWrap"]'),
      'Native title containers: ' + count('.content-title,[class*="contentTitle"],[class*="factionHeader"]'),
      'Warfare links: ' + count('a[href*="factionWarfare"],a[href*="war.php"]'),
      'Full RWPH startup marker: ' + (boot ? String(boot.stage || 'present').slice(0,80) : 'absent / isolated scope'),
      'Full RWPH launcher: ' + (rect ? Math.round(rect.width) + ' x ' + Math.round(rect.height) + '; top=' + Math.round(rect.top) : 'absent'),
      'No secret values or account details collected.'
    ].join('\n');
  }
  function set(el, styles) { Object.keys(styles).forEach(function(k) { el.style.setProperty(k, styles[k], 'important'); }); }
  function mount() {
    if (!document.body || document.getElementById(id)) return;
    var panel = document.createElement('div'); panel.id = id;
    set(panel, {'position':'fixed','top':kind==='basic'?'90px':'150px','left':'8px','z-index':'2147483647','display':'block','visibility':'visible','opacity':'1','width':'auto','max-width':'calc(100vw - 16px)','background':'#17334a','color':'#fff','padding':'8px','border':'2px solid #fff','border-radius':'6px','font':'bold 13px Arial','box-sizing':'border-box','pointer-events':'auto'});
    var button = document.createElement('button'); button.type='button'; button.textContent='RWPH '+kind.toUpperCase()+' TEST RUNNING - TAP';
    set(button, {'display':'block','background':'#17334a','color':'#fff','border':'0','padding':'4px','font':'bold 13px Arial','white-space':'normal','pointer-events':'auto'});
    button.addEventListener('click', function () {
      var previous = panel.querySelector('pre'); if (previous) { previous.remove(); return; }
      var details = document.createElement('pre'); details.textContent=report();
      set(details, {'white-space':'pre-wrap','overflow-wrap':'anywhere','font':'12px Arial','line-height':'1.35','max-height':'60vh','overflow':'auto','margin':'5px 0 0','color':'#fff','background':'#17334a','user-select':'text'});
      panel.appendChild(details);
    });
    panel.appendChild(button); document.body.appendChild(panel);
  }
  mount(); document.addEventListener('DOMContentLoaded',mount); window.addEventListener('pageshow',mount);
  [300,1000,3000,6000,12000].forEach(function(ms){setTimeout(mount,ms);});
})();
