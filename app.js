/* Bơ Blazer 2hand — Telegram Mini App
   Cấu hình username shop trong SHOP_CONFIG bên dưới trước khi phát hành. */
const SHOP_CONFIG = {
  // Chỉ nhập username Telegram của shop, không có @. Ví dụ: "BoBlazer2hand"
  telegramUsername: "YOUR_SHOP_USERNAME",
  currency: "₫"
};

const tg = window.Telegram?.WebApp;
if (tg) {
  tg.ready();
  tg.expand();
  try { tg.setHeaderColor("#f5f1e9"); tg.setBackgroundColor("#f5f1e9"); } catch(e) {}
}
const $ = (s) => document.querySelector(s);
const money = (n) => new Intl.NumberFormat("vi-VN").format(n) + SHOP_CONFIG.currency;
let selectedCategory = "Tất cả";
let selectedProduct = null;
let selectedSize = null;
let cart = JSON.parse(localStorage.getItem("boBlazerCart") || "[]");

function saveCart(){ localStorage.setItem("boBlazerCart", JSON.stringify(cart)); renderCartCount(); }
function toast(message){ const el=$("#toast"); el.textContent=message; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),2300); }
function productById(id){ return window.PRODUCTS.find(p=>p.id===id); }
function renderProducts(){
  const q=$("#searchInput").value.trim().toLocaleLowerCase("vi");
  const list=window.PRODUCTS.filter(p=>{
    const cat=selectedCategory==="Tất cả" || (selectedCategory==="Hàng mới về" ? p.isNew : p.category===selectedCategory);
    const text=(p.name+" "+p.category+" "+p.size.join(" ")).toLocaleLowerCase("vi");
    return cat && text.includes(q);
  });
  $("#productTotal").textContent=list.length+" sản phẩm";
  $("#productGrid").innerHTML=list.length?list.map(p=>`
    <article class="product-card" data-id="${p.id}" tabindex="0">
      <div class="product-photo">
        <img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}" loading="lazy" onerror="this.src='https://placehold.co/600x760/e8e1d6/4a443d?text=Bo+Blazer'">
        ${p.isNew?'<span class="product-tag">NEW IN</span>':''}
        ${p.stock<=0?'<span class="sold-tag">ĐÃ HẾT HÀNG</span>':''}
      </div>
      <div class="product-info"><h3 class="product-name">${escapeHtml(p.name)}</h3>
      <div class="product-meta"><span>${escapeHtml(p.category)}</span><span>Size ${escapeHtml(p.size.join(" / "))}</span></div>
      <div class="product-price">${money(p.price)}</div></div>
    </article>`).join(""):'<div class="empty-state">Chưa tìm thấy sản phẩm phù hợp.</div>';
  document.querySelectorAll(".product-card").forEach(card=>{
    const open=()=>openProduct(card.dataset.id);
    card.addEventListener("click",open);
    card.addEventListener("keydown",e=>{if(e.key==="Enter")open();});
  });
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function escapeAttr(s){return escapeHtml(s);}
function openProduct(id){
  const p=productById(id); if(!p)return;
  selectedProduct=p; selectedSize=p.size[0]||null;
  $("#productDetail").innerHTML=`
    <div class="detail-layout">
      <img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}" onerror="this.src='https://placehold.co/700x900/e8e1d6/4a443d?text=Bo+Blazer'">
      <div class="detail-copy"><p class="eyebrow">${escapeHtml(p.category)} · ${escapeHtml(p.condition)}</p>
      <h2>${escapeHtml(p.name)}</h2><div class="detail-price">${money(p.price)}</div>
      <p class="detail-description">${escapeHtml(p.description)}</p>
      <span class="detail-label">CHỌN SIZE</span><div class="size-list">${p.size.map(s=>`<button class="size-option ${s===selectedSize?'selected':''}" data-size="${escapeAttr(s)}">${escapeHtml(s)}</button>`).join("")}</div>
      <p class="detail-description">Tình trạng: ${escapeHtml(p.condition)} · ${p.stock>0?"Còn hàng":"Đã hết hàng"}</p>
      <button class="dark-btn detail-add" id="addToCart" ${p.stock<=0?"disabled":""}>${p.stock>0?"Thêm vào giỏ hàng":"Tạm hết hàng"} <span>＋</span></button></div>
    </div>`;
  document.querySelectorAll(".size-option").forEach(b=>b.addEventListener("click",()=>{
    selectedSize=b.dataset.size; document.querySelectorAll(".size-option").forEach(x=>x.classList.toggle("selected",x===b));
  }));
  $("#addToCart")?.addEventListener("click",()=>{addToCart(p.id,selectedSize);closeModal($("#productModal"));});
  openModal($("#productModal"));
}
function addToCart(id,size){
  const p=productById(id); if(!p||p.stock<=0)return;
  const found=cart.find(x=>x.id===id&&x.size===size);
  if(found){ if(found.qty>=p.stock){toast("Số lượng vượt quá hàng còn lại.");return;} found.qty++; }
  else cart.push({id,size,qty:1});
  saveCart(); toast("Đã thêm vào giỏ hàng.");
}
function renderCartCount(){ $("#cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0); }
function cartTotal(){return cart.reduce((sum,x)=>sum+(productById(x.id)?.price||0)*x.qty,0);}
function renderCart(){
  const items=$("#cartItems");
  if(!cart.length){items.innerHTML='<div class="empty-state">Giỏ hàng đang trống.<br>Hãy chọn một món đồ bạn yêu thích nhé.</div>';}
  else items.innerHTML=cart.map(x=>{const p=productById(x.id);if(!p)return "";return `
    <div class="cart-line"><img src="${escapeAttr(p.image)}" alt="">
      <div><h3>${escapeHtml(p.name)}</h3><small>Size ${escapeHtml(x.size)} · ${money(p.price)}</small>
      <div class="qty-control"><button data-action="minus" data-id="${x.id}" data-size="${x.size}">−</button><span>${x.qty}</span><button data-action="plus" data-id="${x.id}" data-size="${x.size}">＋</button></div>
      <button class="remove-item" data-action="remove" data-id="${x.id}" data-size="${x.size}">Xóa sản phẩm</button></div>
      <div class="line-price">${money(p.price*x.qty)}</div></div>`;}).join("");
  $("#cartTotal").textContent=money(cartTotal()); $("#checkoutTotal").textContent=money(cartTotal());
  items.querySelectorAll("[data-action]").forEach(b=>b.addEventListener("click",()=>{
    const item=cart.find(x=>x.id===b.dataset.id&&x.size===b.dataset.size);if(!item)return;
    const p=productById(item.id);
    if(b.dataset.action==="plus"){if(item.qty<p.stock)item.qty++;else toast("Không đủ số lượng tồn kho.");}
    if(b.dataset.action==="minus"){item.qty--;if(item.qty<=0)cart=cart.filter(x=>x!==item);}
    if(b.dataset.action==="remove")cart=cart.filter(x=>x!==item);
    saveCart();renderCart();
  }));
}
function openCart(){renderCart();$("#overlay").classList.add("show");$("#cartDrawer").classList.add("open");}
function closeCart(){$("#overlay").classList.remove("show");$("#cartDrawer").classList.remove("open");}
function openModal(el){$("#overlay").classList.add("show");el.classList.add("show");}
function closeModal(el){el.classList.remove("show");if(!$("#cartDrawer").classList.contains("open"))$("#overlay").classList.remove("show");}
function sendOrder(orderText){
  const username=SHOP_CONFIG.telegramUsername.trim().replace(/^@/,"");
  if(tg && typeof tg.sendData==="function"){
    try{tg.sendData(orderText);toast("Đã gửi dữ liệu đơn hàng tới bot.");return;}catch(e){}
  }
  if(!username||username==="YOUR_SHOP_USERNAME"){
    const url="https://t.me/share/url?url="+encodeURIComponent("Bơ Blazer 2hand")+"&text="+encodeURIComponent(orderText);
    window.open(url,"_blank");
    toast("Chưa cài username shop: Telegram mở màn hình chia sẻ đơn. Hãy chọn cuộc trò chuyện của shop.");
    return;
  }
  const url="https://t.me/"+encodeURIComponent(username)+"?text="+encodeURIComponent(orderText);
  window.open(url,"_blank");
}
$("#categories").addEventListener("click",e=>{
  const b=e.target.closest("[data-category]");if(!b)return;
  selectedCategory=b.dataset.category;
  document.querySelectorAll(".category-chip").forEach(x=>x.classList.toggle("active",x===b));renderProducts();
});
$("#searchInput").addEventListener("input",renderProducts);
$("#shopNow").addEventListener("click",()=>$("#collection").scrollIntoView({behavior:"smooth"}));
$("#cartOpen").addEventListener("click",openCart);
$("#cartClose").addEventListener("click",closeCart);
$("#overlay").addEventListener("click",()=>{closeCart();closeModal($("#productModal"));closeModal($("#checkoutModal"));});
$("#modalClose").addEventListener("click",()=>closeModal($("#productModal")));
$("#checkoutClose").addEventListener("click",()=>closeModal($("#checkoutModal")));
$("#checkoutBtn").addEventListener("click",()=>{
  if(!cart.length){toast("Giỏ hàng đang trống.");return;}
  closeCart();$("#checkoutTotal").textContent=money(cartTotal());openModal($("#checkoutModal"));
});
$("#checkoutForm").addEventListener("submit",e=>{
  e.preventDefault();if(!cart.length){toast("Giỏ hàng đang trống.");return;}
  const data=Object.fromEntries(new FormData(e.currentTarget).entries());
  const lines=cart.map(x=>{const p=productById(x.id);return `• ${p.name} | Size ${x.size} | SL ${x.qty} | ${money(p.price*x.qty)}`;}).join("\n");
  const order=`ĐƠN ĐẶT HÀNG — BƠ BLAZER 2HAND\n\n${lines}\n\nTạm tính: ${money(cartTotal())}\n\nNgười nhận: ${data.name}\nSĐT: ${data.phone}\nĐịa chỉ: ${data.address}\nGhi chú: ${data.note||"Không có"}\n\nVui lòng xác nhận tình trạng hàng và phí vận chuyển.`;
  sendOrder(order);
  closeModal($("#checkoutModal"));
  // Giữ giỏ hàng để khách không mất đơn nếu chưa gửi thành công; người mua có thể xóa thủ công.
});
$("#year").textContent=new Date().getFullYear();
renderProducts();renderCartCount();
