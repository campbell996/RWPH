// ==UserScript==
// @name         RWPH PDA Startup Status (Temporary)
// @namespace    RankedWarPayoutHelper.PDAStatus
// @version      1.0.0
// @match        https://www.torn.com/*
// @match        https://torn.com/*
// @grant        none
// @run-at       document-end
// ==/UserScript==
(function(){
'use strict';
function mount(){if(!document.body||document.getElementById('rwph-status-probe-v1672'))return;var b=document.createElement('button');b.id='rwph-status-probe-v1672';b.type='button';b.textContent='RWPH Startup Status - Tap';b.style.cssText='position:fixed!important;top:90px!important;left:8px!important;z-index:2147483647!important;background:#17334a!important;color:#fff!important;padding:8px!important;border:2px solid white!important;border-radius:6px!important;';b.onclick=function(){var a=document.getElementById('rwph-status-details-v1672');if(a){a.remove();return;}a=document.createElement('pre');a.id='rwph-status-details-v1672';a.style.cssText='position:fixed!important;top:135px!important;left:8px!important;max-width:calc(100vw - 32px)!important;white-space:pre-wrap!important;overflow-wrap:anywhere!important;z-index:2147483647!important;background:#17334a!important;color:white!important;padding:10px!important;border:2px solid white!important;font:13px Arial!important;';var l=document.getElementById('rw-payout-launcher'),f=document.getElementById('rwph-startup-diagnostic-v1671'),rect=l&&l.getBoundingClientRect();a.textContent=['PDA startup status (v1.1.672)','Shared DOM startup marker: '+(document.documentElement.getAttribute('data-rwph-boot-v1672')||'ABSENT'),'Native header groups: '+document.querySelectorAll('.links-top-wrap').length,'RWPH launcher: '+(rect?Math.round(rect.width)+' x '+Math.round(rect.height):'absent'),'RWPH fallback: '+(f?'present':'absent'),'No account details or secret values collected.'].join('\n');document.body.appendChild(a);};document.body.appendChild(b);}mount();document.addEventListener('DOMContentLoaded',mount);[300,1000,3000].forEach(function(ms){setTimeout(mount,ms);});})();
