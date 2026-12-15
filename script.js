'use strict';
const langButton=document.querySelector('#lang'),themeButton=document.querySelector('#theme'),menuButton=document.querySelector('#menu'),links=document.querySelector('.links');
const translated=[...document.querySelectorAll('[data-en]')];translated.forEach(el=>el.dataset.es=el.textContent);
function read(k){try{return localStorage.getItem(k)}catch{return null}}function write(k,v){try{localStorage.setItem(k,v)}catch{}}
function setLanguage(lang){document.documentElement.lang=lang;translated.forEach(el=>el.textContent=el.dataset[lang]);langButton.textContent=lang==='es'?'EN':'ES';langButton.setAttribute('aria-label',lang==='es'?'Switch to English':'Cambiar a español');write('ahm-language',lang)}
function setTheme(theme){document.documentElement.dataset.theme=theme;themeButton.textContent=theme==='dark'?'☀':'☾';write('ahm-theme',theme)}
setLanguage(read('ahm-language')==='en'?'en':'es');setTheme(read('ahm-theme')==='light'?'light':'dark');
langButton.addEventListener('click',()=>setLanguage(document.documentElement.lang==='es'?'en':'es'));themeButton.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
function closeMenu(){links.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}menuButton.addEventListener('click',()=>{const open=links.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open))});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
