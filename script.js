
const menuBtn = document.getElementById('menuBtn');
const links = document.getElementById('links');
menuBtn.addEventListener('click',()=>links.classList.toggle('show'));
document.querySelectorAll('#links a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('show')));
