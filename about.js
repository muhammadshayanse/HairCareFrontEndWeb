// SWIPER JS START
// SECTION 3 START
//  Initialize Swiper 
 const swiper1 = new Swiper('.swiper3', {
  slidesPerView: 1,
  spaceBetween: 10,
        autoplay: {
         delay: 3000,
         disableOnInteraction: false,
          },
     pagination: {
          el: ".swiper-pagination3",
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
// SECTION 3 END

// SECTION 5 START
//  Initialize Swiper 
 const swiper2 = new Swiper('.swiper5', {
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
}); 
// SECTION 5 END
// SWIPER JS END


// GSAP JS START
// SECTION 1 START
gsap.from("#section-1 #content-1",{
    scale:0,
    rotate:360,
    duration:2,
})
// SECTION 1 END


// SECTION 2 Start 

gsap.from("#section-2 #con-2-text",{
    sacle:0,
    y:100,
    duration:1,
    scrollTrigger:{
        trigger:"#section-2 #con-2-text",
        scroller:"body",
        start:"top 60%",
        end:"top 30%",
    }
})

// SECTION 2 End

// SECTION 3 Start
gsap.from("#section-3 #center-3",{
    opacity:0,
    y:60,
    duration:1.8,
    scrollTrigger:{
        trigger:"#section-3 #center-3",
        scroller:"body",
        start:"top 78%",
        end:"top 30%",
    }
})

gsap.from("#section-3 .swiper3",{
    opacity:0,
    y:60,
    duration:2.5,
    scrollTrigger:{
        trigger:"#section-3 .swiper3",
        scroller:"body",
        start:"top 75%",
        end:"top 30%",
    }
})
// SECTION 3 END

// SECTION 5 START

gsap.from("#section-5 #side-5",{
    scale:0,
    duration:2,
    scrollTrigger:{
        trigger:"#section-5 #side-5",
        scroller:"body",
        start:"top 78%",
        end:"top 30%",
    }
})

gsap.from("#section-5 #content-5",{
    scale:0,
    duration:2,
    delay:0.5,
    scrollTrigger:{
        trigger:"#section-5 #content-5",
        scroller:"body",
        start:"top 78%",
        end:"top 30%",
    }
})
// SECTION 5 END

// FOOTER START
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
// FOOTER END
// GSAP JS END



