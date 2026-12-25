export function showReceipt(order){
 const done=document.querySelector('#doneBtn');if(!done)return;
 const btn=document.createElement('button');btn.type='button';btn.className='modal-submit receipt-download';btn.textContent='↓ রিসিভ ডাউনলোড';done.before(btn);
 btn.onclick=()=>{
 const lines=['POSONDO GHOR | অর্ডার রিসিভ','--------------------------------','অর্ডার আইডি: '+order.orderId,'তারিখ: '+new Date().toLocaleString('bn-BD'),'নাম: '+order.customerName,'ফোন: '+order.phone,'ঠিকানা: '+order.address,'স্ট্যাটাস: Pending','',...order.items.map((x,i)=>`${i+1}. ${x.name} | ${x.quantity} × ৳${x.price}${x.size?' | সাইজ: '+x.size:''}${x.color?' | রং: '+x.color:''}`),'','পণ্যের মূল্য: ৳'+order.subtotal,'ডেলিভারি চার্জ: ৳'+order.deliveryCharge,'সর্বমোট: ৳'+order.total,'পেমেন্ট: ক্যাশ অন ডেলিভারি','ধন্যবাদ — পছন্দ ঘর'];
 const blob=new Blob(['\ufeff'+lines.join('\n')],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Posondo-Ghor-'+order.orderId+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
 };
}
