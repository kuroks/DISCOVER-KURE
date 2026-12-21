/*Moving ABOUT*/

const menuButton=document.querySelector("#menuButton");
const closeButton=document.querySelector("#closeButton")
const sideMenu=document.querySelector("#sideMenu")
const overlay=document.querySelector("#menuOverlay")

function openMenu() {
  sideMenu.classList.add("open");
  overlay.classList.add("open");
  sideMenu.inert=false;
  menuButton.setAttribute("aria-expanded", "true");
  
} 
function closeMenu() {
  sideMenu.classList.remove("open");
  overlay.classList.remove("open");
  sideMenu.inert=true;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.focus();
  
}

menuButton.addEventListener("click", openMenu);
closeButton.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);
document.addEventListener("keydown", function(event){
  if (event.key==="Escape"){
    closeMenu();
  }
});

/*EXPLOR search model*/

const openSearch=document.querySelector("#openSearch");
const closeSearch=document.querySelector("#closeSearch");
const searchDialog=document.querySelector("#searchDialog");
const searchInput=document.querySelector("#siteSearchInput");

openSearch.addEventListener("click", function(){
  searchDialog.showModal();
  siteSearchInput.focus();
});
closeSearch.addEventListener("click", function(){
  searchDialog.close();
});
