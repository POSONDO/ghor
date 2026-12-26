import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getFirestore,collection,query,where,getDocs} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {firebaseConfig} from "./firebase-config.js";
const db=getFirestore(initializeApp(firebaseConfig));
const form=document.querySelector('#trackForm'),out=document.querySelector('#trackResult');
const labels={pending:'অপেক্ষমাণ',confirmed:'নিশ্চিত',processing:'প্রস্তুত করা হচ্ছে',shipped:'কুরিয়ারে পাঠানো হয়েছে',complete:'সম্পন্ন',completed:'সম্পন্ন',delivered:'ডেলিভারি হয়েছে',cancelled:'বাতিল',returned:'ফেরত'};
const label=s=>labels[String(s||'').toLowerCase()]||s||'অপেক্ষমাণ';
function localOrder(id){try{const d=JSON.parse(localStorage.getItem('pg_order_'+id)||'null');return d&&d.orderId===id?d:null}catch{return null}}
function fallback(id){const d=localOrder(id);out.textContent=d?'অর্ডার গ্রহণের সময়কার স্ট্যাটাস: '+label(d.status)+'। এটি লাইভ স্ট্যাটাস নয়। সর্বশেষ তথ্যের জন্য WhatsApp-এ যোগাযোগ করুন।':'এই অর্ডারের লাইভ ট্র্যাকিং তথ্য পাওয়া যাচ্ছে না। অর্ডার আইডি দিয়ে WhatsApp-এ যোগাযোগ করুন।'}
form.onsubmit=async e=>{e.preventDefault();const id=document.querySelector('#trackId').value.trim().toUpperCase();if(!id)return;out.textContent='খোঁজা হচ্ছে…';
try{const snap=await getDocs(query(collection(db,'publicTracking'),where('orderId','==',id)));if(snap.empty){fallback(id);return}const d=snap.docs[0].data();out.textContent='স্ট্যাটাস: '+label(d.status)+(d.courier?' • কুরিয়ার: '+d.courier:'')+(d.trackingId?' • ট্র্যাকিং আইডি: '+d.trackingId:'');}catch(err){fallback(id)}};
