import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getFirestore,collection,query,where,getDocs} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {firebaseConfig} from "./firebase-config.js";
const db=getFirestore(initializeApp(firebaseConfig)),list=document.querySelector('#categoryList');
function add(name,url){const a=document.createElement('a');a.className='page-action';a.textContent=name;a.href=url;list.append(a)}
list.replaceChildren();add('সব পণ্য','index.html');
try{const snap=await getDocs(query(collection(db,'categories'),where('status','==','Active')));snap.docs.map(d=>d.data()).filter(c=>!c.parentId&&!c.parent).forEach(c=>add(c.name,'index.html?category='+encodeURIComponent(c.name)))}catch(e){const p=document.createElement('p');p.textContent='ক্যাটাগরি লোড হয়নি।';list.append(p)}
