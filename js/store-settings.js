import {doc,onSnapshot} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
// Public storefront presentation. Keep the existing HTML as fallback.
export function bindStoreSettings(db){
 const el=(s)=>document.querySelector(s);
 const imageUrl=(v)=>{try{const u=new URL(v,location.href);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}};
 const linkUrl=(v)=>{try{const u=new URL(v,location.href);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}};
 const watch=(key,fn)=>onSnapshot(doc(db,'settings',key),s=>fn(s.exists()?s.data():{}),e=>console.warn('Store settings unavailable:',key,e.code));
 const logos=[...document.querySelectorAll('.store-header .logo, .footer-logo')];
 watch('logo',d=>{const url=d.logoUrl&&imageUrl(d.logoUrl);logos.forEach(logo=>{const mark=logo.querySelector('.logo-mark');if(!mark)return;mark.replaceChildren();mark.classList.toggle('has-logo',!!url);logo.classList.toggle('has-brand-image',!!url);if(url){const img=new Image();img.alt=d.altText||'POSONDO GHOR';img.onload=()=>{};img.onerror=()=>{mark.textContent='P';mark.classList.remove('has-logo');logo.classList.remove('has-brand-image')};img.src=url;mark.append(img)}else mark.textContent='P';logo.href=d.linkUrl&&linkUrl(d.linkUrl)||'index.html';});});
 // Store contact information is intended for customers. Admin details are used only as a fallback when readable.
 const contact=el('#footerContact');let store={},admin={};
 function renderContact(){if(!contact)return;contact.replaceChildren();const add=(label,value,href)=>{if(!value)return;const row=document.createElement('div');row.className='contact-line';const text=document.createElement(href?'a':'span');text.textContent=label+value;if(href)text.href=href;row.append(text);contact.append(row)};
 const phone=store.phone||admin.phone,email=store.email||admin.email,address=store.address;
 add('ফোন: ',phone,phone?'tel:'+String(phone).replace(/[^+0-9]/g,''):'');add('ইমেইল: ',email,email?'mailto:'+encodeURIComponent(email):'');add('ঠিকানা: ',address,'');
 }
 watch('store',d=>{store=d;renderContact()});watch('admin',d=>{admin=d;renderContact()});
 const home = !location.pathname.endsWith('/product.html') && !location.pathname.endsWith('/contact.html');
 if(!home) return;
 const hero=el('.hero'),copy=el('.hero-copy');const title=copy?.querySelector('h1'),subtitle=copy?.querySelector('p');const originalTitle=title?.innerHTML,originalSubtitle=subtitle?.textContent;
 watch('homepage',d=>{if(title){if(d.title)title.textContent=d.title;else title.innerHTML=originalTitle}if(subtitle)subtitle.textContent=d.subtitle||originalSubtitle;});
 let slideIndex=0,slides=[],slideLink='';const slide=document.createElement('a');slide.className='store-slide';slide.style.cssText='display:none;margin:18px auto;max-width:1400px;overflow:hidden;border-radius:16px';const slideImg=new Image();slideImg.alt='Store promotion';slideImg.style.cssText='display:block;width:100%;height:auto;object-fit:contain';slide.append(slideImg);el('.category-nav')?.after(slide);
 function showSlide(){if(!slides.length){slide.style.display='none';return}slide.style.display='block';slideImg.src=slides[slideIndex%slides.length];if(slideLink)slide.href=slideLink;else slide.removeAttribute('href');}
 watch('slider',d=>{slides=Array.from({length:6},(_,i)=>d['slider'+(i+1)]).filter(Boolean).map(imageUrl).filter(Boolean);slideLink=d.sliderLink&&linkUrl(d.sliderLink)||'';slideIndex=0;showSlide()});setInterval(()=>{if(slides.length>1){slideIndex=(slideIndex+1)%slides.length;showSlide()}},5000);
 const banner=document.createElement('a');banner.className='store-banner';banner.style.display='none';const bi=new Image();bi.style.cssText='width:100%;display:block;height:auto;object-fit:contain';banner.append(bi);el('.category-nav')?.after(banner);
 let bannerData={};function showBanner(){const mobile=matchMedia('(max-width:620px)').matches;const src=imageUrl((mobile&&bannerData.mobileImage)||bannerData.desktopImage||bannerData.mobileImage||'');if(!bannerData.desktopImage&&!bannerData.mobileImage||!src){banner.style.display='none';return}bi.src=src;bi.alt=bannerData.title||'Store banner';banner.style.display='block';const link=bannerData.linkUrl&&linkUrl(bannerData.linkUrl);if(link)banner.href=link;else banner.removeAttribute('href')}
 watch('banner',d=>{bannerData=d;showBanner()});window.addEventListener('resize',showBanner);
 watch('themes',d=>{for(const [key,prop] of [['primaryColor','--green'],['secondaryColor','--cream'],['accentColor','--lime']]){if(/^#[0-9a-f]{6}$/i.test(d[key]||''))document.documentElement.style.setProperty(prop,d[key]);else document.documentElement.style.removeProperty(prop)}});
}
