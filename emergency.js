(() => {
 const free=6;document.querySelector("#emergencyFree").textContent=`${free} / 15`;
 document.querySelector("#emergencyForm").onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));const a=SevaStore.get("emergencies");a.push({...d,id:SevaStore.uid(),createdAt:Date.now()});SevaStore.set("emergencies",a);e.target.reset();SevaNotify("Demo request saved. This did not contact emergency services.","warning")};

})();

