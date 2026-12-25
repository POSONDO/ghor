import {getFirestore,collection,query,where,getDocs} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {getApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
// Called after the storefront Firebase app has initialized.
export function initBottomNav(){
 const nav=document.createElement('nav');nav.className='bottom-nav';nav.setAttribute('aria-label','দোকানের নেভিগেশন');
 nav.innerHTML=`<a href="index.html"><span class="nav-icon">⌂</span>হোম</a><button type="button" data-nav="categories"><span class="nav-icon">▦</span>ক্যাটাগরি</button><button type="button" data-nav="search"><span class="nav-icon">⌕</span>সার্চ</button><button type="button" data-nav="track"><span class="nav-icon">▣</span>ট্র্যাক পার্সেল</button><a href="contact.html"><span class="nav-icon">✉</span>কন্টাক্ট</a>`;
 document.body.append(nav);
 const dialog=document.createElement('dialog');dialog.className='nav-dialog';document.body.append(dialog);
 function open(html){dialog.innerHTML='<button class="close-nav" type="button" aria-label="বন্ধ করুন">×</button>'+html;dialog.querySelector('.close-nav').onclick=()=>dialog.close();if(!dialog.open)dialog.showModal()}
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 nav.querySelector('[data-nav=categories]').onclick=()=>{
 open('<h2>ক্যাটাগরি</h2><div class="nav-cats"></div>');const list=dialog.querySelector('.nav-cats');
 const links=[...document.querySelectorAll('#categoryNav a')];
 if(!links.length){const a=document.createElement('a');a.href='index.html#products';a.textContent='সব পণ্য ও ক্যাটাগরি';list.append(a);}
 links.forEach(a=>{const link=document.createElement('a');link.textContent=a.textContent;const cat=a.dataset.category;link.href=cat&&cat!=='all'?'index.html?category='+encodeURIComponent(cat)+'#products':(a.href.includes('category=')?a.href:'index.html#products');list.append(link)});
 };
 nav.querySelector('[data-nav=search]').onclick=()=>{const input=document.querySelector('#searchInput');if(input){input.scrollIntoView({block:'center'});input.focus()}else location.href='index.html#searchInput'};
 nav.querySelector('[data-nav=track]').onclick=()=>{
 open('<h2>পার্সেল ট্র্যাক করুন</h2><form><label for="trackOrder">ফোন নম্বর অথবা অর্ডার আইডি</label><input id="trackOrder" required placeholder="01... অথবা PG..." maxlength="60"><button type="submit">স্ট্যাটাস দেখুন</button></form><div class="track-result" role="status"></div>');
 const form=dialog.querySelector('form'),result=dialog.querySelector('.track-result');
 form.onsubmit=async e=>{e.preventDefault();const id=form.querySelector('input').value.trim();if(!id)return;result.textContent='খোঁজা হচ্ছে…';try{
 const snap=await getDocs(query(collection(getFirestore(getApp()),'publicTracking'),where(/^01[3-9][0-9]{8}$/.test(id)?'phone':'orderId','==',id)));
 if(snap.empty){result.textContent='এই অর্ডারের ট্র্যাকিং তথ্য পাওয়া যায়নি। কন্টাক্ট থেকে যোগাযোগ করুন।';return}
 const d=snap.docs[0].data();result.textContent='স্ট্যাটাস: '+(d.status||'Pending')+(d.courier?' • কুরিয়ার: '+d.courier:'')+(d.trackingId?' • ট্র্যাকিং আইডি: '+d.trackingId:'');
 }catch(err){result.textContent='ট্র্যাকিং তথ্য এখন পাওয়া যাচ্ছে না। কন্টাক্ট থেকে যোগাযোগ করুন।'}};
 };
 if(location.pathname.endsWith('contact.html'))nav.querySelector('a[href="contact.html"]').classList.add('active');
 else nav.querySelector('a').classList.add('active');
}
