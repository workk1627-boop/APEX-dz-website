const products=[
{name:"APEX BLACK TEE",cat:"men",price:25,material:"100% Polyester",sizes:"S / M / L / XL",image:""},
{name:"APEX WHITE TEE",cat:"men",price:25,material:"100% Polyester",sizes:"S / M / L / XL",image:""},
{name:"APEX PERFORMANCE SHORTS",cat:"men",price:35,material:"Performance Fabric",sizes:"S / M / L / XL",image:""},
{name:"APEX SCULPT TEE",cat:"women",price:25,material:"100% Polyester",sizes:"S / M / L / XL",image:""},
{name:"APEX SCULPT LEGGINGS",cat:"women",price:45,material:"Performance Fabric",sizes:"S / M / L / XL",image:""},
{name:"APEX SPORTS BRA",cat:"women",price:30,material:"Performance Fabric",sizes:"S / M / L / XL",image:""},
{name:"APEX FIGHT SHORTS",cat:"combat",price:40,material:"Fightwear Fabric",sizes:"S / M / L / XL",image:""},
{name:"APEX COMBAT TEE",cat:"combat",price:30,material:"100% Polyester",sizes:"S / M / L / XL",image:""}];
let active="all",selected=null;
function render(){productsEl.innerHTML=products.filter(p=>active==="all"||p.cat===active).map((p,i)=>`<article class="product" onclick="openOrder(${products.indexOf(p)})"><div class="pic">${p.image?`<img src="${p.image}" alt="${p.name}">`:`<div class="placeholder">APEX</div>`}</div><div class="info"><div><h3>${p.name}</h3><p>${p.material} · ${p.sizes}</p></div><div class="price">$${p.price}</div></div></article>`).join("")}
function filter(c,b){active=c;document.querySelectorAll("#filters button").forEach(x=>x.classList.remove("active"));b.classList.add("active");render()}
function openOrder(i){selected=products[i];orderProduct.innerHTML=`<div style="border:1px solid #292929;padding:15px;font-size:12px"><strong>${selected.name}</strong><br>Price: $${selected.price}<br>Material: ${selected.material}<br>Sizes: ${selected.sizes}</div>`;success.textContent="";modal.classList.add("open")}
function closeOrder(){modal.classList.remove("open")}
function sendOrder(e){e.preventDefault();success.innerHTML=`Order received as a request. Connect this form to your WhatsApp or email to receive customer orders.`}
render();