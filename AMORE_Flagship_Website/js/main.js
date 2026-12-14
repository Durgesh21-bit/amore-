(() => {
 const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
 const toast=$('.toast'); let toastTimer;
 function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2500);}
 const menu=$('.menu-toggle'), mobile=$('.mobile-nav');
 menu?.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
 $$('.mobile-nav a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')));
 const shade=$('.drawer-shade'), search=$('.search-drawer'), cart=$('.cart-drawer');
 function closeDrawers(){search?.classList.remove('open');cart?.classList.remove('open');shade?.classList.remove('open');}
 $('.search-toggle')?.addEventListener('click',()=>{search.classList.add('open');shade.classList.add('open');$('.search-drawer input')?.focus();});
 $('.close-search')?.addEventListener('click',closeDrawers);
 $('.cart-toggle')?.addEventListener('click',()=>{cart.classList.add('open');shade.classList.add('open');renderCart();});
 $('.close-cart')?.addEventListener('click',closeDrawers);shade?.addEventListener('click',closeDrawers);
 const products=window.AMORE_PRODUCTS||[];
 let bag=JSON.parse(localStorage.getItem('amore-preview-bag')||'[]');
 const saveBag=()=>{localStorage.setItem('amore-preview-bag',JSON.stringify(bag));updateCount();};
 function updateCount(){ $$('.cart-count').forEach(el=>el.textContent=bag.reduce((n,x)=>n+x.qty,0));}
 function card(p){return `<article class="product-card"><a class="product-image" href="product.html?id=${encodeURIComponent(p.id)}"><img src="${p.image}" alt="${p.name} — illustrative product image" loading="lazy"></a><p class="product-type">${p.category.toUpperCase()} · ${p.collection}</p><h3>${p.name}</h3><p class="product-desc">${p.desc}</p><button class="product-enquire" data-enquire="${p.id}">ENQUIRE ↗</button></article>`;}
 $$('[data-product-grid]').forEach(grid=>{let list=grid.dataset.productGrid==='featured'?products.slice(0,4):products;grid.innerHTML=list.map(card).join('');});
 function renderCart(){const wrap=$('.cart-items');if(!wrap)return;wrap.innerHTML=bag.length?bag.map(item=>{const p=products.find(x=>x.id===item.id);return p?`<div class="cart-line"><img src="${p.image}" alt=""><div><strong>${p.name}</strong><small>Quantity: ${item.qty}</small></div><button class="remove-item" data-remove="${p.id}">REMOVE</button></div>`:''}).join(''):'<p class="muted">Your selection is currently empty.</p>'; }
 function addToBag(id){const found=bag.find(x=>x.id===id);if(found)found.qty++;else bag.push({id,qty:1});saveBag();renderCart();notify('Added to your preview selection.');}
 document.addEventListener('click',e=>{const enq=e.target.closest('[data-enquire]');if(enq){const p=products.find(x=>x.id===enq.dataset.enquire);if(p){const subject=encodeURIComponent('AMORE product enquiry: '+p.name);const body=encodeURIComponent('Hello AMORE,\\n\\nI would like to enquire about '+p.name+'. Please share verified specifications, pricing and availability.\\n\\nThank you.');location.href='mailto:amorebyisha@gmail.com?subject='+subject+'&body='+body;}}
 const remove=e.target.closest('[data-remove]');if(remove){bag=bag.filter(x=>x.id!==remove.dataset.remove);saveBag();renderCart();}});
 const searchInput=$('.search-drawer input'), results=$('.search-results');
 searchInput?.addEventListener('input',()=>{const q=searchInput.value.toLowerCase().trim();results.innerHTML=q?products.filter(p=>(p.name+' '+p.category+' '+p.collection).toLowerCase().includes(q)).map(p=>`<a href="product.html?id=${p.id}">${p.name} <small>— ${p.category}</small></a>`).join('')||'<p class="muted">No matching pieces found.</p>':'';});
 const filter=$('#category-filter');let selectedCollection='All';
 function applyFilters(){const grid=$('[data-product-grid="all"]');if(!grid)return;const category=filter?.value||'All';const list=products.filter(p=>(category==='All'||p.category===category)&&(selectedCollection==='All'||p.collection===selectedCollection));grid.innerHTML=list.length?list.map(card).join(''):'<p class="muted">No pieces are listed in this selection yet. Contact AMORE for a personal enquiry.</p>';}
 filter?.addEventListener('change',applyFilters);
 $$('[data-collection]').forEach(btn=>btn.addEventListener('click',()=>{$$('[data-collection]').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');selectedCollection=btn.dataset.collection;applyFilters();}));
 if(location.pathname.endsWith('collections.html')){const params=new URLSearchParams(location.search);const c=params.get('category');if(c&&filter){filter.value=c;}const coll=params.get('collection');if(coll){selectedCollection=coll==='essentials'?'AMORE ESSENTIALS':coll==='signature'?'AMORE SIGNATURE':'AMORE ÉCLAT';$$('[data-collection]').forEach(b=>b.classList.toggle('selected',b.dataset.collection===selectedCollection));}applyFilters();}
 if(location.pathname.endsWith('product.html')){const p=products.find(x=>x.id===new URLSearchParams(location.search).get('id'))||products[0];if(p){$('#detail-image').src=p.image;$('#detail-image').alt=p.name+' — illustrative image';$('#detail-name').textContent=p.name;$('#detail-collection').textContent=p.collection+' · '+p.category.toUpperCase();$('#detail-desc').textContent=p.desc;$('#detail-enquire')?.addEventListener('click',()=>{const subject=encodeURIComponent('AMORE product enquiry: '+p.name);location.href='mailto:amorebyisha@gmail.com?subject='+subject;});}}
 $('#appointment')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const subject=encodeURIComponent('AMORE enquiry — '+f.get('interest'));const body=encodeURIComponent('Name: '+f.get('name')+'\\nEmail: '+f.get('email')+'\\nInterest: '+f.get('interest')+'\\n\\nMessage:\\n'+f.get('message'));location.href='mailto:amorebyisha@gmail.com?subject='+subject+'&body='+body;});
 $$('.year').forEach(el=>el.textContent=new Date().getFullYear());updateCount();
})();