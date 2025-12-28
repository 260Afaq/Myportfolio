let menu = document.querySelector('#menu-icon');
let navbar= document.querySelector('.navbar');


menu.onclick= () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll = () =>{
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}

  var typed = new Typed('.multiple-text', {
      strings: ['Frontend Developer.', 'Backend Developer'],
      typeSpeed: 80,
      backspeed:80,
      backsDelay:80,
      loop:80,
    });