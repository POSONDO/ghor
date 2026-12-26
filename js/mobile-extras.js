const wa=document.createElement('a');wa.className='whatsapp-float';wa.href='https://wa.me/8801714120955?text='+encodeURIComponent('হ্যালো, পছন্দ ঘর থেকে পণ্য সম্পর্কে জানতে চাই।');wa.target='_blank';wa.rel='noopener noreferrer';wa.setAttribute('aria-label','WhatsApp এ যোগাযোগ');wa.innerHTML='<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.4-4.8A8.5 8.5 0 1 1 20.5 11.6Z"/><path d="M8.3 7.5c.4-.3 1-.3 1.3.2l1 1.8c.2.4.1.7-.2 1l-.6.6c.7 1.4 1.7 2.3 3.1 2.9l.6-.7c.3-.3.7-.4 1-.2l1.8.9c.4.2.5.7.3 1.1-.5 1.1-1.5 1.5-2.6 1.2-3.5-.9-6.3-3.6-7-6.8-.2-.8.4-1.6 1.3-2Z"/></svg><span>WhatsApp</span>';document.body.append(wa);

let installEvent=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
window.addEventListener('appinstalled',()=>{installEvent=null;document.querySelector('.install-promo')?.remove()});
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
const mobile=matchMedia('(max-width: 800px)').matches||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(mobile&&!standalone&&!localStorage.getItem('pg_install_seen'))setTimeout(()=>{
 if(localStorage.getItem('pg_install_seen')||matchMedia('(display-mode: standalone)').matches||navigator.standalone)return;
 const box=document.createElement('section');box.className='install-promo';
 box.innerHTML='<button type="button" class="install-close" aria-label="বন্ধ করুন">×</button><strong>পছন্দ ঘর ইনস্টল করুন</strong><p>হোম স্ক্রিনে রেখে সহজে কেনাকাটা করুন।</p><button type="button" class="install-go">ইনস্টল করুন</button><p class="install-help" hidden></p>';
 document.querySelector('.store-header')?.after(box);
 localStorage.setItem('pg_install_seen','1');
 box.querySelector('.install-close').onclick=()=>box.remove();
 box.querySelector('.install-go').onclick=async()=>{if(installEvent){const e=installEvent;installEvent=null;await e.prompt();await e.userChoice;box.remove()}else{const help=box.querySelector('.install-help');help.hidden=false;help.textContent=/iPhone|iPad|iPod/i.test(navigator.userAgent)?'Safari-তে Share → Add to Home Screen নির্বাচন করুন।':'ব্রাউজারের মেনু (⋮) থেকে Install app বা Add to Home screen নির্বাচন করুন। অপশন না থাকলে Chrome বা Safari-তে খুলুন।'}};
},3000);
