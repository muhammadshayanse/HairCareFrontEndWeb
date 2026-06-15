// GSAP JS START
// SECTION 1 START
gsap.from("#section-1 #content-1",{
    scale:0,
    rotate:360,
    duration:2,
})
// SECTION 1 END


// SECTION 2 START
gsap.from("#section-2 .work",{
    opacity:0,
    y:60,
    stagger:0.6,
    duration:2.5,
    scrollTrigger:{
        trigger:"#section-2 .work",
        scroller:"body",
        start:"top 70%",
        end:"top 30%",
    }
})
// SECTION 2 END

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
