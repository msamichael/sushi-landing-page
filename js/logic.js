

function showSidebar() {

 const headerSidebar = document.querySelector('.header__sidebar');

console.log('hi');

 if (headerSidebar !== null){

     headerSidebar.classList.add('active');
 } else {
    console.log(`Side bar doesn't exist`);
 }

 console.log('bye');
 
   
   
}

function hideSidebar() {
//    const sidebar = document.querySelector(".header__sidebar");
//    sidebar.style.display = "none";
 document.getElementsByClassName('header__sidebar').classList.remove('active');
   
   
}
