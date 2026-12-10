window.SevaStore = (() => {
  const KEYS = {bookings:"seva_bookings",ratings:"seva_ratings",blood:"seva_blood_stock",donors:"seva_donors",emergencies:"seva_emergencies",medicines:"seva_medicines"};
  const read=(key,fallback=[])=>{try{const v=localStorage.getItem(key);return v===null?fallback:JSON.parse(v)}catch{return fallback}};
  const write=(key,value)=>{localStorage.setItem(key,JSON.stringify(value));window.dispatchEvent(new CustomEvent("seva:updated",{detail:{key}}));return value};
  const get=(name,fallback=[])=>read(KEYS[name],fallback);
  const set=(name,value)=>write(KEYS[name],value);
  const uid=()=>`sv-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
  window.addEventListener("storage",e=>{if(Object.values(KEYS).includes(e.key))window.dispatchEvent(new CustomEvent("seva:updated",{detail:{key:e.key}}))});
  return {KEYS,get,set,uid};
})();