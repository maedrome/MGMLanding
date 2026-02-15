const menuButton = document.getElementById("menuButton");
const dropdownMenu = document.getElementById("dropdownMenu");
// const swiperElArr = document.querySelectorAll('swiper-container');
const swiperEl = document.querySelector('swiper-container');
const swiperEl2 = document.querySelector('.swiper-container-2');
const swiperEl3 = document.querySelector('.swiper-container-3');
const whatsappButton = document.querySelector('.whatsapp-button');
const playButton = document.querySelector('.playButton');
const playSvg = document.querySelector('.playSvg');
const pauseSvg = document.querySelector('.pauseSvg');
const playButton2 = document.querySelector('.playButton2')
const playSvg2 = document.querySelector('.playSvg2');
const pauseSvg2 = document.querySelector('.pauseSvg2');
let isTransitioning=false;
let currentImageIndex = 0;
let transitioningImages = new Set();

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
      delay: 6500,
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
      delay: 3000,
      disableOnInteraction: false
    },
    loop:true,
    effect:'fade',
    crossFade: true,
    slidesPerView:'1',
    speed:400,
    preloadImages: true,
    updateOnImagesReady: true,
    observer: true,
    observeParents: true,
    on: {
      init() {
        // ...
      },
    }
  };

  const swiperParams3 = {
    centeredSlides: true,
    allowTouchMove: false,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false
    },
    loop:true,
    effect:'fade',
    crossFade: true,
    slidesPerView:'1',
    speed:400,
    preloadImages: true,
    updateOnImagesReady: true,
    observer: true,
    observeParents: true,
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
  Object.assign(swiperEl3, swiperParams3);
  swiperEl.initialize();
  swiperEl2.initialize();
  swiperEl3.initialize();
  swiperEl2.swiper.autoplay.stop();
  swiperEl3.swiper.autoplay.stop();

  const swiperContainers = document.querySelectorAll('.swiper-container-2, .swiper-container-3');
  
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('gpu-enabled');
        entry.target.swiper.autoplay.start();
        observer.unobserve(entry.target); // Stop observing after first intersection
      }
    });
  }, { threshold: 0.4 }); // Adjust threshold as needed
  
  swiperContainers.forEach(container => observer.observe(container));

});

window.addEventListener('scroll', (event) => {
  const threshold = window.innerHeight * 0.2; // 20% of the viewport height
  if (window.scrollY > threshold) {
    whatsappButton.classList.remove('invisible', 'opacity-0', 'translate-y-2');
    whatsappButton.classList.add('visible','opacity-100', 'translate-y-0');
  } 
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

playButton2.addEventListener('click', (event) => {
  playSvg2.classList.toggle('hidden');
  pauseSvg2.classList.toggle('hidden');
  if (swiperEl3.swiper.autoplay.running) {
    swiperEl3.swiper.autoplay.stop();
  } else {
    swiperEl3.swiper.autoplay.start()
  }
})

document.querySelectorAll('.collapse').forEach((divElement)=>{
  divElement.addEventListener('click', function(event) {
    // Busca el botón dentro del div en lugar de en todo el documento
    if (event.target !== this) {
      // This ensures the click happened on a child element, not the div's padding
      this.querySelector('.collapse-title').click();
      this.querySelector('input').click();
    }
  })
});

const switchContainer = (newIndex) => {
  const allACOptions = document.querySelectorAll('.card-container .card');
  const allButtons = document.querySelectorAll('.button-container div button');
  if (currentImageIndex == newIndex) return;
  allButtons[newIndex].classList.remove('-left-8', '[clip-path:_inset(0_0_0_24px)]','lg:-left-11');
  allButtons[newIndex].classList.add('left-0', '[clip-path:_inset(0_0_0_0)]');
  allButtons[newIndex].classList.remove('border-gray-500');
  allButtons[newIndex].classList.add('border-black');
  allButtons[newIndex].classList.remove('text-gray-500');
  allButtons[newIndex].classList.add('font-[440]');
  allACOptions[newIndex].classList.remove('invisible');
  void allACOptions[newIndex].offsetWidth;
  allACOptions[newIndex].classList.remove('opacity-0');
  allACOptions[currentImageIndex].classList.add('opacity-0');
  allButtons[currentImageIndex].classList.remove('left-0', '[clip-path:_inset(0_0_0_0)]');
  allButtons[currentImageIndex].classList.add('-left-8', '[clip-path:_inset(0_0_0_24px)]','lg:-left-11');
  allButtons[currentImageIndex].classList.add('text-gray-500');
  allButtons[currentImageIndex].classList.remove('font-[440]');
  allButtons[currentImageIndex].classList.add('border-gray-500');
  allButtons[currentImageIndex].classList.remove('border-black');
  transitioningImages.add(currentImageIndex); // grabo todos los currentImageIndex para que al resolverse la cola de transitionend revise con un if si hay un oldIndex igual en la lista y proceder a borrarlo
  const oldIndex = currentImageIndex; //grabo el indice del contenedor para que el añadir invisible dependa de esta constante y no de algo dinámico
  const handleTransitions = () => {
    if(transitioningImages.has(oldIndex) && oldIndex!==currentImageIndex){//el oldIndex debe ser diferente al currentImageIndex para evitar borrar una imagen que se esté observando 
      allACOptions[oldIndex].classList.add('invisible');
      transitioningImages.delete(oldIndex);
    }
    allACOptions[oldIndex].removeEventListener('transitionend', handleTransitions)
  }
  allACOptions[oldIndex].addEventListener('transitionend', handleTransitions);
  currentImageIndex=newIndex;
}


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

// ─── Contact Dialog ─────────────────────────────────────────────────────────

// ── EmailJS config ── Fill in your own IDs before deploying ──
const EMAILJS_PUBLIC_KEY  = 'KbHEt0mTWU-1X45N_';   // Settings ▸ Account ▸ Public Key
const EMAILJS_SERVICE_ID  = 'service_0dwzail';   // Email ▸ Email Templates ▸ Service ID
const EMAILJS_TEMPLATE_ID = 'template_0je41tz';  // Email ▸ Email Templates ▸ Template ID
// ─────────────────────────────────────────────────────────────────────────────

// Initialize EmailJS once the SDK is ready
(function initEmailJS() {
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }
})();

// Open the modal
function openContactDialog() {
  const dialog = document.getElementById('contactDialog');
  dialog.classList.add('modal-open');
  // Reset to form view every time it opens
  document.getElementById('contactForm').classList.remove('hidden');
  document.getElementById('contactSuccess').classList.add('hidden');
  document.getElementById('cf-error').classList.add('hidden');
  document.getElementById('cf-submit').disabled = false;
  document.querySelector('#cf-submit span').textContent = 'Enviar mensaje';
  // Focus first field after transition
  setTimeout(() => document.getElementById('cf-name').focus(), 200);
}

// Close the modal
function closeContactDialog() {
  document.getElementById('contactDialog').classList.remove('modal-open');
}

// Close only when both mousedown AND mouseup happen outside the modal-box
(function () {
  var mouseDownOutside = false;

  document.addEventListener('mousedown', function (e) {
    var dialog = document.getElementById('contactDialog');
    if (!dialog.classList.contains('modal-open')) return;
    var box = dialog.querySelector('.modal-box');
    mouseDownOutside = !box.contains(e.target);
  });

  document.addEventListener('mouseup', function (e) {
    var dialog = document.getElementById('contactDialog');
    if (!dialog.classList.contains('modal-open')) return;
    var box = dialog.querySelector('.modal-box');
    var mouseUpOutside = !box.contains(e.target);
    if (mouseDownOutside && mouseUpOutside) closeContactDialog();
    mouseDownOutside = false;
  });
})();

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeContactDialog();
});

// Wire every .open-contact-dialog element
document.querySelectorAll('.open-contact-dialog').forEach((el) => {
  el.addEventListener('click', openContactDialog);
});

// Validate & send via EmailJS
function sendContactForm() {
  const name    = document.getElementById('cf-name').value.trim();
  const email   = document.getElementById('cf-email').value.trim();
  const phone   = document.getElementById('cf-phone').value.trim();
  const message = document.getElementById('cf-message').value.trim();

  // Basic validation: email + message are required
  if (!email || !message) {
    document.getElementById('cf-error').classList.remove('hidden');
    return;
  }
  document.getElementById('cf-error').classList.add('hidden');

  // Disable button while sending
  const btn = document.getElementById('cf-submit');
  btn.disabled = true;
  btn.querySelector('span').textContent = 'Enviando…';

  // Payload — keys must match the variables in your EmailJS template
  const templateParams = {
    from_name:  name || 'Sin nombre',
    from_email: email,
    phone:      phone || 'No proporcionado',
    message:    message
  };

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
    .then(function () {
      // Show success screen
      document.getElementById('contactForm').classList.add('hidden');
      document.getElementById('contactSuccess').classList.remove('hidden');
      // Clear fields for next time
      ['cf-name','cf-email','cf-phone','cf-message'].forEach(id => document.getElementById(id).value = '');
    })
    .catch(function (err) {
      console.error('EmailJS error:', err);
      btn.disabled = false;
      btn.querySelector('span').textContent = 'Enviar mensaje';
      document.getElementById('cf-error').textContent = 'Error al enviar. Intenta de nuevo.';
      document.getElementById('cf-error').classList.remove('hidden');
    });
}

