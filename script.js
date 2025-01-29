const menuButton = document.getElementById("menuButton");
const dropdownMenu = document.getElementById("dropdownMenu");
// const swiperElArr = document.querySelectorAll('swiper-container');
const swiperEl = document.querySelector('swiper-container');
const swiperEl2 = document.querySelector('.swiper-container-2');
const whatsappButton = document.querySelector('.whatsapp-button');
const playButton = document.querySelector('.playButton')
const playSvg = document.querySelector('.playSvg');
const pauseSvg = document.querySelector('.pauseSvg');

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

  const swiperParams2 = {
    centeredSlides: true,
    allowTouchMove: false,
    autoplay: {
      delay: 2300,
      disableOnInteraction: false
    },
    loop:true,
    effect:'fade',
    crossFade:true,
    slidesPerView:'1',
    speed:900,
    on: {
      init() {
        // ...
      },
    }
  };
  // now we need to assign all parameters to Swiper element
  // for(let swiperEl of swiperElArr){
  //   Object.assign(swiperEl, swiperParams);
  //   swiperEl.initialize();
  // };
  
  
  // and now initialize it
  
  Object.assign(swiperEl, swiperParams);
  Object.assign(swiperEl2, swiperParams2);
  swiperEl.initialize();
  swiperEl2.initialize();
});


window.addEventListener('scroll', (event) => {
  const threshold = window.innerHeight * 0.2; // 20% of the viewport height
  if (window.scrollY > threshold) {
    whatsappButton.classList.remove('invisible', 'opacity-0', 'translate-y-2');
    whatsappButton.classList.add('visible','opacity-100', 'translate-y-0');
  } 
})

swiperEl2.addEventListener('mouseenter', (event) => {
  playButton.classList.remove('opacity-0')
})

swiperEl2.addEventListener('mouseleave', (event) => {
  playButton.classList.add('opacity-0')
})

playButton.addEventListener('click', (event) => {
  playSvg.classList.toggle('hidden');
  pauseSvg.classList.toggle('hidden');
  if (swiperEl2.swiper.autoplay.running) {
    swiperEl2.swiper.autoplay.stop();
  } else {
    swiperEl2.swiper.autoplay.start()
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


