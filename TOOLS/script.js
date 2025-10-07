const navLinks = document.querySelectorAll('header nav ul li a');
const butt = document.querySelector('.butt')
const Iframe = document.querySelector('.Iframe')
const thumb = document.querySelector('.thumb')
const dropHolder = document.querySelector('.drop-holder')
const dropdown = document.querySelector('.dropdown')
const inners = document.querySelectorAll('.inner')
const menu = document.querySelector('.menu')


navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    // Remove 'active' from all links
    navLinks.forEach(l => l.classList.remove('active'));
    // Add 'active' to the clicked link
    link.classList.add('active');
  });
});
menu.addEventListener('click', () => {
  if (menu.innerHTML === '<i class="fa fa-bars" aria-hidden="true"></i>') {
    menu.innerHTML = '<i class="fa fa-times" aria-hidden="true" style="font-size:1.6em; "></i>'
  } else {
    menu.innerHTML = '<i class="fa fa-bars" aria-hidden="true"></i>'
  }

})
inners.forEach(inner => {
  inner.addEventListener('click', () => {
    inners.forEach(el => el.style.backgroundColor = 'rgb(197, 194, 194)')
    inner.style.backgroundColor = 'orange'
  })
 
})


butt.addEventListener('click', () => {
  thumb.style.display = 'none'
  Iframe.style.display = 'block'
})

dropHolder.addEventListener('mouseover', () => {
  dropdown.style.display = 'block'
})

dropdown.addEventListener('mouseout', () => {
  dropdown.style.display = 'none'
})
