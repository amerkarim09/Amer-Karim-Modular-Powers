(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ModPower=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function read(raw,signed,message){
  const s=String(raw).trim().replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)<1776?1632:1776)));
  if(!(signed?/^-?[0-9]{1,12}$/:/^[0-9]{1,12}$/).test(s))throw new Error(message);
  return BigInt(s);
}
function compute(base,exponent,modulus){
  const a=read(base,true,'أدخل أساسًا صحيحًا لا يزيد على 12 رقمًا.');
  const n=read(exponent,false,'أدخل أسًا صحيحًا غير سالب لا يزيد على 12 رقمًا.');
  const m=read(modulus,false,'أدخل مقسومًا عليه صحيحًا موجبًا لا يزيد على 12 رقمًا.');
  if(m===0n)throw new Error('لا يمكن حساب باقي القسمة على صفر.');
  const initial=(a%m+m)%m;
  let power=initial, acc=1n%m, e=n, rows=[];
  while(e>0n){
    const used=e%2n===1n;
    if(used)acc=acc*power%m;
    rows.push({e:String(e),power:String(power),used,acc:String(acc)});
    power=power*power%m;
    e/=2n;
  }
  return {initial:String(initial),result:String(acc),rows};
}
return {compute};
}));
