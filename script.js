const menuButton = document.getElementById("menuButton");
const dropdownMenu = document.getElementById("dropdownMenu");
const swiperElArr = document.querySelectorAll('swiper-container');
const whatsappButton = document.querySelector('.whatsapp-button');

document.addEventListener('DOMContentLoaded', function () {
  const swiperParams = {
    pagination: {
      el: '.swiper-pagination',
      clickable: true,  // Makes the pagination bullets clickable
    },
    navigation: {
      enabled: true,
      nextEl: '.swiper-next-button',
      prevEl: '.swiper-prev-button'
    },
    keyboard: {
      enabled: true,
      onlyInViewport: false,
    },
    centeredSlides: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: true,
    },
    injectStyles: [`
      .swiper-pagination-fraction {
        background: rgba(0, 0, 0, 0.2);
      }
      `],
    slidesPerView:'1',
    speed:900,
    on: {
      init() {
        // ...
      },
    }
  };
  // now we need to assign all parameters to Swiper element
  for(let swiperEl of swiperElArr){
    Object.assign(swiperEl, swiperParams);
    swiperEl.initialize();
  };
  
  
  // and now initialize it
  
})

window.addEventListener('scroll', (event) => {
  const threshold = window.innerHeight * 0.2; // 20% of the viewport height
  if (window.scrollY > threshold) {
    whatsappButton.classList.remove('invisible', 'opacity-0', 'translate-y-2');
    whatsappButton.classList.add('visible','opacity-100', 'translate-y-0');
  } 
})

// const toggleDropdown = () => {
//     dropdownMenu.classList.toggle('invisible');
//     dropdownMenu.focus()  
// }

// const closeDropdown = (event) => {
//     const clickedElement = event.relatedTarget;
//     console.log(clickedElement)
//     if(dropdownMenu.contains(clickedElement)){
//       setTimeout(()=>dropdownMenu.classList.toggle('invisible'),100)
//     }
//     if(clickedElement!==menuButton&&!dropdownMenu.contains(clickedElement)){
//       dropdownMenu.classList.toggle('invisible');
//     }
// }


