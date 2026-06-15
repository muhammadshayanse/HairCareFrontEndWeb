// GSAP JS START
// SECTION 1 START
gsap.from("#section-1 #content-1",{
    scale:0,
    rotate:360,
    duration:2,
})
// SECTION 1 END
// SECTION 2 START
gsap.from("#section-2 h2",{
    opacity:0,
    y:-60,
    duration:1.5,
    scrollTrigger:{
        trigger:"#section-2 h2",
        scroller:"body",
        start:"top 75%",
        end:"top 30%",
    }
})
gsap.from("#section-2 h1",{
    opacity:0,
    y:-60,
    duration:1.5,
    delay:1,
    scrollTrigger:{
        trigger:"#section-2 h1",
        scroller:"body",
        start:"top 77%",
        end:"top 30%",
    }
})
gsap.from("#section-2 form",{
    opacity:0,
    x:-100,
    duration:1.5,
    delay:1,
    scrollTrigger:{
        trigger:"#section-2 form",
        scroller:"body",
        start:"top 70%",
        end:"top 30%",
    }
})
gsap.from("#section-2 .image-container",{
    scale:0,
    rotate:720,
    duration:1.5,
    scrollTrigger:{
        trigger:"#section-2 .image-container",
        scroller:"body",
        start:"top 58%",
        end:"top 30%",
    }
})
// SECTION 2 End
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