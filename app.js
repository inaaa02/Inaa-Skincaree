(() => {
"use strict";
const products = Array.isArray(window.INAA_PRODUCTS) ? window.INAA_PRODUCTS : [];
const $ = id => document.getElementById(id);
const safeRead = key => { try { const value=JSON.parse(localStorage.getItem(key)||"[]"); return Array.isArray(value)?value:[]; } catch { return []; } };
let cart = safeRead("inaa_cart_v1").filter(x=>x && typeof x.id==="string" && Number.isInteger(x.qty) && x.qty>0);
let wishlist = safeRead("inaa_wishlist_v1").filter(x=>typeof x==="string");
let category = "Semua";
const rupiah = n => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const save = () => { localStorage.setItem("inaa_cart_v1",JSON.stringify(cart)); localStorage.setItem("inaa_wishlist_v1",JSON.stringify(wishlist)); updateCounts(); };
function toast(message){const el=$("toast");if(!el)return;el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2200);}
function updateCounts(){ $("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0); $("wishlistCount").textContent=wishlist.length; }
function make(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;}
function renderProducts(){
 const grid=$("productGrid");if(!grid)return;
 const query=$("searchInput").value.trim().toLocaleLowerCase("id");
 let list=products.filter(p=>(category==="Semua"||p.category===category)&&`${p.name} ${p.brand}`.toLocaleLowerCase("id").includes(query));
 const sort=$("sortFilter").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 grid.replaceChildren();
 if(!list.length){grid.append(make("p","empty-message","Produk tidak ditemukan."));return;}
 list.forEach(p=>{
  const card=make("article","product-card");
  card.append(make("div","product-visual",p.brand+"\n"+p.name));
  card.append(make("p","product-brand",p.brand));
  card.append(make("h3","",p.name));
  card.append(make("p","product-price",rupiah(p.price)));
  const actions=make("div","product-actions");
  const add=make("button","add-button","Tambah ke keranjang");add.type="button";add.addEventListener("click",()=>addCart(p.id));
  const wish=make("button","wish-button",wishlist.includes(p.id)?"♥":"♡");wish.type="button";wish.setAttribute("aria-label","Simpan ke wishlist");wish.addEventListener("click",()=>toggleWish(p.id));
  actions.append(add,wish);card.append(actions);grid.append(card);
 });
}
function addCart(id){const p=products.find(x=>x.id===id);if(!p)return;const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});save();toast("Produk ditambahkan ke keranjang.");}
function toggleWish(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save();renderProducts();renderWishlist();toast("Wishlist diperbarui.");}
function showOverlay(id){const el=$(id);if(el)el.hidden=false;}
function closeOverlay(id){const el=$(id);if(el)el.hidden=true;}
function renderCart(){
 const box=$("cartItems");if(!box)return;box.replaceChildren();
 let total=0;
 if(!cart.length)box.append(make("p","empty-message","Keranjang masih kosong."));
 cart.forEach(item=>{const p=products.find(x=>x.id===item.id);if(!p)return;total+=p.price*item.qty;
  const row=make("div","cart-line"),info=make("div","");info.append(make("strong","",p.name),make("p","",`${rupiah(p.price)} × ${item.qty}`));
  const controls=make("div","quantity-controls");const minus=make("button","","−");minus.type="button";minus.addEventListener("click",()=>changeQty(p.id,-1));const qty=make("span","",String(item.qty));const plus=make("button","","+");plus.type="button";plus.addEventListener("click",()=>changeQty(p.id,1));controls.append(minus,qty,plus);row.append(info,controls);box.append(row);
 });
 $("cartTotal").textContent=rupiah(total);$("checkoutButton").disabled=!cart.length;
}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);save();renderCart();}
function renderWishlist(){const box=$("wishlistItems");if(!box)return;box.replaceChildren();const list=products.filter(p=>wishlist.includes(p.id));if(!list.length)box.append(make("p","empty-message","Wishlist masih kosong."));list.forEach(p=>{const row=make("div","cart-line"),info=make("div","");info.append(make("strong","",p.name),make("p","",rupiah(p.price)));const btn=make("button","remove-button","Hapus");btn.addEventListener("click",()=>toggleWish(p.id));row.append(info,btn);box.append(row);});}
function checkout(){
 if(!cart.length)return;
 const lines=cart.map(item=>{const p=products.find(x=>x.id===item.id);return p?`- ${p.name} (${item.qty} pcs) = ${rupiah(p.price*item.qty)}`:"";}).filter(Boolean);
 const total=cart.reduce((sum,item)=>{const p=products.find(x=>x.id===item.id);return sum+(p?p.price*item.qty:0);},0);
 const message=["Halo Inaa Skincare, saya ingin bertanya/memesan:","",...lines,"",`Perkiraan total: ${rupiah(total)}`,"Mohon konfirmasi stok, varian, dan total akhir pesanan."].join("\n");
 window.open("https://wa.me/6281256776788?text="+encodeURIComponent(message),"_blank","noopener,noreferrer");
}
$("searchInput").addEventListener("input",renderProducts);
$("categoryFilter").addEventListener("change",e=>{category=e.target.value;renderProducts();});
$("sortFilter").addEventListener("change",renderProducts);
$("cartOpen").addEventListener("click",()=>{renderCart();showOverlay("cartOverlay");});
$("wishlistOpen").addEventListener("click",()=>{renderWishlist();showOverlay("wishlistOverlay");});
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",()=>closeOverlay(b.dataset.close)));
document.querySelectorAll(".overlay").forEach(o=>o.addEventListener("click",e=>{if(e.target===o)closeOverlay(o.id);}));
$("checkoutButton").addEventListener("click",checkout);
$("menuToggle").addEventListener("click",()=>{const nav=$("mainNav");const open=nav.classList.toggle("open");$("menuToggle").setAttribute("aria-expanded",String(open));});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("open")));
$("year").textContent=String(new Date().getFullYear());
save();renderProducts();renderWishlist();
})();