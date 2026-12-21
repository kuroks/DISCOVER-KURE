/*Moving ABOUT*/

const menuButton=document.querySelector("#menuButton");
const closeButton=document.querySelector("#closeButton")
const sideMenu=document.querySelector("#seideMenu")
const overlay=document.querySelector("#menuOverlay")

function openMenu() {
  sideMenu.classList.add("open");
  overlay.classList.add("open");
  sideMenu.insert=false;
  menuButton.setAttribute("aria-expand", "true");
  
} 
function closeMenu() {
  sideMenu.classList.remove("open");
  overlay.classList.remove("open");
  sideMenu.insert=true;
  menuButton.setAttribute("aria-expand", "false");
  menuButton.focus();
  
}

menuButton.addEventListener("click", openMenu);
closeButton.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);
document.addEventLisetener("keydown", function(event){
  if (event.key==="Escape"){
    closeMenu();
  }
});
