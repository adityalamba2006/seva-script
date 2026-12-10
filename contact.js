(() => {
 document.querySelector("#contactForm").onsubmit=e=>{e.preventDefault();if(!e.target.reportValidity())return;SevaNotify("Thanks! Your message passed validation. This demo does not send it to a hospital.");e.target.reset()};
})();
