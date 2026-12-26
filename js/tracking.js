import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {getFirestore,collection,query,where,getDocsFromServer} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js';
import {firebaseConfig} from './firebase-config.js';
const db=getFirestore(initializeApp(firebaseConfig));
const form=document.querySelector('#trackForm'), out=document.querySelector('#trackResult'), input=document.querySelector('#trackId');
const labels={pending:'অপেক্ষমাণ',confirmed:'নিশ্চিত',processing:'প্রস্তুত করা হচ্ছে',shipped:'কুরিয়ারে পাঠানো হয়েছে',complete:'সম্পন্ন',completed:'সম্পন্ন',delivered:'ডেলিভারি হয়েছে',cancelled:'বাতিল',returned:'ফেরত'};
const normalize=s=>String(s||'').replace(/[০-৯]/g,c=>String('০১২৩৪৫৬৭৮৯'.indexOf(c))).replace(/[\s\u200B-\u200D\uFEFF]/g,'').toUpperCase();
const label=s=>labels[String(s||'').toLowerCase()]||s||'অপেক্ষমাণ';
form.addEventListener('submit',async e=>{
 e.preventDefault(); const id=normalize(input.value); input.value=id;
 if(!id){out.textContent='অর্ডার আইডি লিখুন।';return;}
 const button=form.querySelector('button'); button.disabled=true; out.textContent='খোঁজা হচ্ছে…';
 try{
  const snap=await getDocsFromServer(query(collection(db,'publicTracking'),where('orderId','==',id)));
  if(snap.empty){out.textContent='এই অর্ডার আইডি পাওয়া যায়নি। আইডি মিলিয়ে দেখুন। (কোড: NOT_FOUND)';return;}
  const records=snap.docs.map(d=>d.data()).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
  const d=records[0]; out.textContent='অর্ডার: '+id+' | স্ট্যাটাস: '+label(d.status)+(d.courier?' | কুরিয়ার: '+d.courier:'')+(d.trackingId?' | ট্র্যাকিং আইডি: '+d.trackingId:'');
 }catch(err){console.error('Tracking lookup failed:',err);out.textContent='ট্র্যাকিং সার্ভারে সংযোগ বা অনুমতির সমস্যা হয়েছে। আবার চেষ্টা করুন। (কোড: '+(err.code||'UNKNOWN')+')';}
 finally{button.disabled=false;}
});
