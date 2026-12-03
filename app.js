const offers=[
 {id:1,name:"ArazTrader",rating:"98.7%",orders:"1,248",price:1.70,currency:"AZN",min:50,max:1500,payment:"Bank köçürməsi",side:"buy",initial:"A"},
 {id:2,name:"Leyla_P2P",rating:"99.2%",orders:"864",price:1.71,currency:"AZN",min:100,max:2500,payment:"Card",side:"buy",initial:"L"},
 {id:3,name:"CaspianDesk",rating:"97.9%",orders:"532",price:1.69,currency:"AZN",min:30,max:900,payment:"Nağd",side:"buy",initial:"C"},
 {id:4,name:"NorthBridge",rating:"99.5%",orders:"2,104",price:1.72,currency:"AZN",min:200,max:5000,payment:"Bank köçürməsi",side:"sell",initial:"N"},
 {id:5,name:"BlueMarket",rating:"98.4%",orders:"719",price:1.73,currency:"AZN",min:80,max:1800,payment:"Card",side:"sell",initial:"B"},
 {id:6,name:"TradePoint",rating:"96.8%",orders:"391",price:1.68,currency:"AZN",min:40,max:1200,payment:"Nağd",side:"sell",initial:"T"}
];
let side="buy", selected=null;
const $=id=>document.getElementById(id);
function render(){
 const q=$("searchInput").value.toLowerCase(), cur=$("currencyFilter").value, pay=$("paymentFilter").value;
 const list=offers.filter(o=>o.side===side&&(o.name.toLowerCase().includes(q)||o.payment.toLowerCase().includes(q))&&(cur==="all"||o.currency===cur)&&(pay==="all"||o.payment===pay));
 $("offersBody").innerHTML=list.map(o=>`<tr><td><div class="seller"><span class="avatar">${o.initial}</span><span><b>${o.name}</b><small>★ ${o.rating} tamamlanmış: ${o.orders}</small></span></div></td><td><span class="price">${o.price.toFixed(2)} ${o.currency}</span><span class="sub">1 USDT üçün demo qiymət</span></td><td>${o.min} – ${o.max} AZN<span class="sub">Test limitləri</span></td><td><span class="payment">${o.payment}</span></td><td><span class="sub">${side==="buy"?"Alış elanı":"Satış elanı"}</span></td><td><button class="trade-btn" data-id="${o.id}">${side==="buy"?"Al":"Sat"}</button></td></tr>`).join("");
 $("emptyState").classList.toggle("hidden",list.length>0);
 document.querySelectorAll(".trade-btn").forEach(b=>b.addEventListener("click",()=>openOrder(+b.dataset.id)));
}
function toast(msg){$("toast").textContent=msg;$("toast").classList.remove("hidden");setTimeout(()=>$("toast").classList.add("hidden"),2600)}
function openOrder(id){selected=offers.find(o=>o.id===id);$("offerSummary").innerHTML=`<b>${selected.name}</b><br>Demo qiymət: ${selected.price.toFixed(2)} ${selected.currency}<br>Ödəniş üsulu: ${selected.payment}<br>Test limitləri: ${selected.min}–${selected.max} AZN`;$("amountInput").value="";$("orderModal").classList.remove("hidden")}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>{side=t.dataset.side;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===t));render()}));
["searchInput","currencyFilter","paymentFilter"].forEach(id=>$(id).addEventListener("input",render));
$("closeModal").onclick=()=>$("orderModal").classList.add("hidden");
$("orderModal").addEventListener("click",e=>{if(e.target===$("orderModal"))$("orderModal").classList.add("hidden")});
$("createOrderBtn").onclick=()=>{
 const amount=Number($("amountInput").value);
 if(!amount||amount<selected.min||amount>selected.max){toast(`Məbləğ ${selected.min}–${selected.max} AZN aralığında olmalıdır.`);return}
 const orders=JSON.parse(localStorage.getItem("novaDemoOrders")||"[]");
 orders.unshift({seller:selected.name,amount,currency:"AZN",status:"Demo yaradıldı",date:new Date().toLocaleString("az-AZ")});
 localStorage.setItem("novaDemoOrders",JSON.stringify(orders));
 $("orderModal").classList.add("hidden");$("activeCount").textContent=String(orders.length+2).padStart(2,"0");toast("Demo sifariş yaradıldı. Heç bir ödəniş edilmədi.");
};
$("myOrdersBtn").onclick=()=>{const orders=JSON.parse(localStorage.getItem("novaDemoOrders")||"[]");toast(orders.length?`Demo sifariş sayı: ${orders.length}. Brauzer yaddaşında saxlanılır.`:"Hələ demo sifariş yaratmamısan.")};
$("loginBtn").onclick=()=>toast("Giriş funksiyası növbəti backend mərhələsində qurulacaq.");
$("registerBtn").onclick=()=>toast("Qeydiyyat funksiyası növbəti backend mərhələsində qurulacaq.");
$("menuToggle").onclick=()=>toast("Menyu: P2P bazarı • Sifarişlər • Necə işləyir?");
render();
