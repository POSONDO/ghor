import {getFirestore,collection,query,where,getDocs} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {getApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
// Called after the storefront Firebase app has initialized.
export function initBottomNav(){
 const nav=document.createElement('nav');nav.className='bottom-nav';nav.setAttribute('aria-label','দোকানের নেভিগেশন');
 nav.innerHTML=`<a href="index.html"><span class="nav-icon">⌂</span>হোম</a><button type="button" data-nav="categories"><span class="nav-icon">▦</span>ক্যাটাগরি</button><button type="button" data-nav="search"><span class="nav-icon">⌕</span>সার্চ</button><button type="button" data-nav="track"><span class="nav-icon">▣</span>ট্র্যাক পার্সেল</button><a href="contact.html"><span class="nav-icon">✉</span>কন্টাক্ট</a>`;
 document.body.append(nav);
 const trackLink=document.createElement('a');trackLink.href='tracking.html';trackLink.className='header-track';trackLink.textContent='ট্র্যাকিং';
 document.querySelector('.store-header')?.append(trackLink);

 nav.querySelector('[data-nav=categories]').onclick=()=>location.href='categories.html';
 nav.querySelector('[data-nav=search]').onclick=()=>location.href='search.html';
 nav.querySelector('[data-nav=track]').onclick=()=>location.href='tracking.html';
 const current=location.pathname.split('/').pop();
 const active=current==='tracking.html'?'[data-nav=track]':current==='search.html'?'[data-nav=search]':current==='categories.html'?'[data-nav=categories]':current==='contact.html'?'a[href="contact.html"]':'a[href="index.html"]';
 nav.querySelector(active)?.classList.add('active');
}
