/* Shared JS helpers for Karmic Solutions
   - uses localStorage for persistence
   - key names: ks_admins, ks_employees, ks_menu, ks_requests, ks_selections
*/

async function adminLogin(username, password) {
  const response = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  return response.json();
}

async function employeeLogin(username, password) {
  const response = await fetch('/api/employee/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  return response.json();
}

// Navbar open/close (for mobile)
function setupNavToggle(){
  document.querySelectorAll('.nav-toggle').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.body.classList.toggle('nav-open');
      const side = document.querySelector('.side-nav');
      if(side) side.style.display = side.style.display === 'block' ? 'none' : 'block';
    })
  });
}

/* Common UI helpers */
function goHome(){ window.location.href = '/index.html' }
function kLogoSetup(){
  document.querySelectorAll('.k-link').forEach(el=>{
    el.addEventListener('click', ()=> window.location.href = '/index.html');
  });
}

/* Real-time 9pm lock check for employee pages */
function isBefore9pm(){
  const now = new Date();
  const hour = now.getHours();
  return hour < 21; // choices available only until 21:00
}

/* Call initializers */
(function init(){
  try{
    // initializers can go here
  }catch(e){
    console.error(e);
  }
})();