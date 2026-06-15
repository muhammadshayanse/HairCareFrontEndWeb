var load = document.querySelector("#loader")

 setTimeout(function(){
 load.style.top = "-100%"
 },4000);


// SWIPER JS START
// SECTION 5 START
//  Initialize Swiper 
 const swiper1 = new Swiper('.swiper5', {
  slidesPerView: 1,
  spaceBetween: 10,
        autoplay: {
         delay: 3000,
         disableOnInteraction: false,
          },
     pagination: {
          el: ".swiper-pagination5",
          clickable: true,
        },

  // Responsive breakpoints
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 40,
    },
  },
});
// SECTION 5 END

// SECTION 8 START
//  Initialize Swiper 
 const swiper2 = new Swiper('.swiper8', {
  slidesPerView: 1,
  spaceBetween: 10,
        autoplay: {
         delay: 3000,
         disableOnInteraction: false,
          },
     pagination: {
          el: ".swiper-pagination8",
          clickable: true,
        },
}); 
// SECTION 8 END
// SWIPER JS END


// GSAP JS START
// SECTION 1 START
gsap.from("#overlay-1 #content-1",{
  opacity:0,
  y:100,
  duration:1.5,
  delay:4,
})
// SECTION 1 END

// SECTION 3 START
gsap.from("#section-3 #center-3",{
    opacity:0,
    y:50,
    duration:1,
    scrollTrigger:{
        trigger:"#section-3 #center-3",
        scroller:"body",
        start:"top 70%",
        end:"top 35%",
    }
})
gsap.from("#section-3 #contents-3",{
    opacity:0,
    y:50,
    duration:1,
    stagger:0.4,
    scrollTrigger:{
        trigger:"#section-3 #contents-3",
        scroller:"body",
        start:"top 65%",
        end:"top 30%",
    }
})
 // SECTION 3 END


//  SECTION 4 START

gsap.from("#section-4 #center-4",{
    opacity:0,
    y:50,
    duration:1.5,
    scrollTrigger:{
        trigger:"#section-4 #center-4",
        scroller:"body",
        start:"top 70%",
        end:"top 30%",
    }
})
gsap.from("#section-4 #form-box",{
    opacity:0,
    y:60,
    duration:2,
    stagger:0.4,
    scrollTrigger:{
        trigger:"#section-4 #form-box",
        scroller:"body",
        start:"top 70%",
        end:"top 30%",
    }
})
gsap.from("#section-4 .btn-4-box",{
    opacity:0,
    y:50,
    duration:1.5,
    scrollTrigger:{
        trigger:"#section-4 .btn-4-box",
        scroller:"body",
        start:"top 85%",
        end:"top 30%",
    }
})
//  SECTION 4 END


//  SECTION 5 START
gsap.from("#section-5 #center-5",{
    opacity:0,
    y:60,
    duration:1.8,
    scrollTrigger:{
        trigger:"#section-5 #center-5",
        scroller:"body",
        start:"top 78%",
        end:"top 30%",
    }
})

gsap.from("#section-5 .swiper-slide",{
    opacity:0,
    y:60,
    duration:2.5,
    scrollTrigger:{
        trigger:"#section-5 .swiper-slide",
        scroller:"body",
        start:"top 75%",
        end:"top 30%",
    }
})

//  SECTION 5 END

//  SECTION 6 START

gsap.from("#section-6 #center-6",{
    opacity:0,
    y:60,
    duration:2.5,
    scrollTrigger:{
        trigger:"#section-6 #center-6",
        scroller:"body",
        start:"top 75%",
        end:"top 30%",
    }
})

gsap.from("#section-6 .work",{
    opacity:0,
    y:60,
    stagger:0.4,
    duration:1.5,
    scrollTrigger:{
        trigger:"#section-6 .work",
        scroller:"body",
        start:"top 70%",
        end:"top 30%",
    }
})
//  SECTION 6 END

//  SECTION 7 START

gsap.from("#section-7 #center-7",{
    opacity:0,
    y:-40,
    duration:2,
    scrollTrigger:{
        trigger:"#section-7 #center-7",
        scroller:"body",
        start:"top 78%",
        end:"top 30%",
    }
})
gsap.from("#section-7 #contents-7",{
    scale:0,
    stagger:0.8,
    duration:3,
    scrollTrigger:{
        trigger:"#section-7 #contents-7",
        scroller:"body",
        start:"top 78%",
        end:"top 30%",
    }
})

//  SECTION 7 START

//  SECTION 8 START
gsap.from("#section-8 #side-8",{
    scale:0,
    duration:2,
    scrollTrigger:{
        trigger:"#section-8 #side-8",
        scroller:"body",
        start:"top 78%",
        end:"top 30%",
    }
})

gsap.from("#section-8 #content-8",{
    scale:0,
    duration:2,
    delay:0.5,
    scrollTrigger:{
        trigger:"#section-8 #content-8",
        scroller:"body",
        start:"top 78%",
        end:"top 30%",
    }
})
gsap.from("#foot #foot-icons-part1",{
    opacity:0,
    y:70,
    duration:2,
    scrollTrigger:{
        trigger:"#foot #foot-icons-part1",
        scroller:"body",
        start:"top 90%",
        end:"top 30%",
    }
})

//  SECTION 8 END
// GSAP JS END