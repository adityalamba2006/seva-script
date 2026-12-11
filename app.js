(() => {
  const $=(s,r=document)=>r.querySelector(s);
  const notify=(msg,type="success")=>{
    let host=$("#toastHost"); if(!host){host=document.createElement("div");host.id="toastHost";host.className="toast-container position-fixed top-0 end-0 p-3";document.body.append(host)}
    const el=document.createElement("div");el.className=`toast text-bg-${type} border-0`;el.role="status";
    el.innerHTML=`<div class="d-flex"><div class="toast-body"></div><button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>`;
    el.querySelector(".toast-body").textContent=msg;host.append(el);const t=new bootstrap.Toast(el,{delay:3200});t.show();el.addEventListener("hidden.bs.toast",()=>el.remove());
  };
  const nav = `<nav class="navbar navbar-expand-lg sticky-top"><div class="container"><a class="navbar-brand" href="index.html" target="_blank" rel="noopener noreferrer">Hospital<span class="brand-dot"> Seva.</span></a><button class="navbar-toggler border-secondary" data-bs-toggle="collapse" data-bs-target="#mainNav"><span class="navbar-toggler-icon"></span></button><div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">${[["Home","index.html"],["Doctors","doctors.html"],["Beds","beds.html"],["Bookings","bookings.html"],["Emergency","emergency.html"],["Blood Bank","blood.html"],["Medicine Tracker","tracker.html"],["Contact","contact.html"]].map(([n,u])=>`<li class="nav-item"><a class="nav-link" href="${u}" target="_blank" rel="noopener noreferrer">${n}</a></li>`).join("")}</ul></div></div></nav>`;
  document.addEventListener("DOMContentLoaded",()=>{
    const mount=$("#siteNav");if(mount)mount.innerHTML=nav;
    document.querySelectorAll("[data-year]").forEach(e=>e.textContent=new Date().getFullYear());
    document.querySelectorAll("form[data-local-form]").forEach(f=>f.addEventListener("submit",e=>e.preventDefault()));
    window.SevaNotify=notify;
  });
  window.addEventListener("seva:updated",()=>document.dispatchEvent(new Event("seva:refresh")));
})();