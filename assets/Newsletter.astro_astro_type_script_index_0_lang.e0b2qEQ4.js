document.addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("newsletter-form"),t=document.getElementById("form-message");e&&t&&e.addEventListener("submit",async o=>{o.preventDefault();const s=e.querySelector("#email"),n=e.querySelector('button[type="submit"]');if(!s.value||!s.validity.valid){r("Please enter a valid email address.","error");return}n.disabled=!0,n.textContent="Subscribing...";try{await new Promise(a=>setTimeout(a,1e3)),r("Thank you for subscribing! Check your email for confirmation.","success"),e.reset()}catch{r("Something went wrong. Please try again later.","error")}finally{n.disabled=!1,n.innerHTML=`
            <span class="flex items-center gap-2">
              Subscribe
              <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </span>
          `}});function r(o,s){t.textContent=o,t.className=`mt-4 text-sm ${s==="success"?"text-green-300":"text-red-300"}`,t.classList.remove("hidden"),setTimeout(()=>{t.classList.add("hidden")},5e3)}});
