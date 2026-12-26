// Render the confirmed order locally; no customer data is sent to an image service.
const safe=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>'৳'+Number(n||0).toLocaleString('en-BD');
function loadImage(url){return new Promise(resolve=>{if(!url)return resolve(null);const img=new Image();img.crossOrigin='anonymous';const timer=setTimeout(()=>resolve(null),3500);img.onload=()=>{clearTimeout(timer);resolve(img)};img.onerror=()=>{clearTimeout(timer);resolve(null)};img.src=url})}
export function showReceipt(order){
 const done=document.querySelector('#doneBtn');if(!done)return;
 const btn=document.createElement('button');btn.type='button';btn.className='modal-submit receipt-download';btn.textContent='↓ ইনভয়েস ডাউনলোড (PNG)';done.before(btn);
 btn.onclick=async()=>{btn.disabled=true;btn.textContent='ইনভয়েস তৈরি হচ্ছে…';try{
 if(document.fonts)await document.fonts.ready;
 const items=order.items||[],imgs=await Promise.all(items.map(x=>loadImage(x.selectedImageUrl||x.imageUrl)));
 const W=1000,canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 const font=(size,bold=false)=>`${bold?'700':'400'} ${size}px 'Hind Siliguri', 'Noto Sans Bengali', sans-serif`;
 ctx.font=font(25);const wrap=(str,max,size=25,bold=false)=>{ctx.font=font(size,bold);let lines=[],line='';for(const word of String(str||'—').split(/\s+/)){const next=line?line+' '+word:word;if(ctx.measureText(next).width>max&&line){lines.push(line);line=word}else line=next}if(line)lines.push(line);return lines};
 const fields=[['অর্ডার আইডি',order.orderId],['তারিখ',new Date().toLocaleDateString('bn-BD')],['নাম',order.customerName],['মোবাইল',order.phone],['ঠিকানা',order.address],['পেমেন্ট','ক্যাশ অন ডেলিভারি']].map(([label,value])=>({label,lines:wrap(value,610)}));
 const rows=items.map(x=>({x,lines:wrap(x.name,535,26,true),detail:wrap([x.size&&'সাইজ: '+x.size,x.color&&'রং: '+x.color,'পরিমাণ: '+x.quantity+' × '+money(x.price)].filter(Boolean).join('  •  '),535,22)}));
 const fieldH=fields.reduce((n,f)=>n+Math.max(48,f.lines.length*35+12),0),rowH=rows.map(r=>Math.max(125,r.lines.length*36+r.detail.length*30+35));
 const H=270+fieldH+85+rowH.reduce((a,b)=>a+b,0)+235+100;canvas.width=W;canvas.height=H;
 const rect=(x,y,w,h,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill()};
 const txt=(s,x,y,size=25,bold=false,color='#17251f',align='left')=>{ctx.font=font(size,bold);ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline='top';ctx.fillText(String(s),x,y)};
 rect(0,0,W,H,0,'#eaf1e9');rect(20,20,W-40,H-40,28,'#ffffff');
 const grad=ctx.createLinearGradient(20,20,980,230);grad.addColorStop(0,'#103d30');grad.addColorStop(1,'#23795a');rect(20,20,960,210,25,grad);
 rect(58,55,75,75,18,'#c8ef78');txt('P',95,61,52,true,'#143e2d','center');txt('POSONDO GHOR',154,52,40,true,'#ffffff');txt('পছন্দ ঘর  •  SHOP THE DIFFERENCE',155,110,23,false,'#d8edcf');
 txt('অর্ডার ইনভয়েস',60,169,30,true,'#ffffff');txt('CONFIRMED ORDER',920,177,19,true,'#c8ef78','right');
 let y=260;for(const f of fields){txt(f.label,60,y,24,true,'#637268');f.lines.forEach((l,i)=>txt(l,310,y+i*35,25,true));y+=Math.max(48,f.lines.length*35+12)}
 y+=16;rect(55,y,890,52,12,'#e9f3e6');txt('পণ্যের বিবরণ',75,y+10,25,true,'#176b4c');txt('মূল্য',920,y+10,25,true,'#176b4c','right');y+=70;
 rows.forEach(({x,lines,detail},i)=>{const h=rowH[i];rect(55,y,890,h-8,12,i%2?'#f4f7f1':'#f8faf6');rect(68,y+12,88,Math.min(96,h-30),10,'#e1e9df');if(imgs[i]){try{ctx.drawImage(imgs[i],72,y+16,80,Math.min(88,h-38))}catch{}}else txt('P',112,y+32,36,true,'#176b4c','center');let yy=y+13;lines.forEach(l=>{txt(l,175,yy,26,true);yy+=36});detail.forEach(l=>{txt(l,175,yy,22,false,'#647269');yy+=30});txt(money(x.price*x.quantity),920,y+18,26,true,'#176b4c','right');y+=h});
 y+=12;txt('পণ্যের মূল্য',60,y,25);txt(money(order.subtotal),920,y,25,true,'#17251f','right');y+=43;txt('ডেলিভারি চার্জ',60,y,25);txt(money(order.deliveryCharge),920,y,25,true,'#17251f','right');y+=52;rect(55,y,890,65,14,'#176b4c');txt('সর্বমোট (COD)',75,y+15,28,true,'#ffffff');txt(money(order.total),920,y+12,32,true,'#c8ef78','right');y+=90;txt('পছন্দ ঘর থেকে কেনাকাটার জন্য ধন্যবাদ!',500,y,25,true,'#176b4c','center');
 const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('PNG unavailable');const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Posondo-Ghor-Invoice-'+String(order.orderId).replace(/[^a-zA-Z0-9_-]/g,'')+'.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 }catch(e){console.error(e);btn.textContent='আবার ইনভয়েস ডাউনলোড করুন';btn.disabled=false;return}btn.disabled=false;btn.textContent='↓ ইনভয়েস আবার ডাউনলোড';};
}
