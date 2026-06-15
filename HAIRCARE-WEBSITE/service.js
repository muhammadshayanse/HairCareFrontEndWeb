// GSAP JS START
// SECTION 1 START
gsap.from("#section-1 #content-1",{
    scale:0,
    rotate:360,
    duration:2,
})
// SECTION 1 END

// SECTION 2 START

gsap.from("#section-2 #center-2",{
    opacity:0,
    y:50,
    duration:1,
    scrollTrigger:{
        trigger:"#section-2 #center-2",
        scroller:"body",
        start:"top 70%",
        end:"top 35%",
    }
})
gsap.from("#section-2 #contents-2",{
    opacity:0,
    y:50,
    duration:1,
    stagger:0.4,
    scrollTrigger:{
        trigger:"#section-2 #contents-2",
        scroller:"body",
        start:"top 65%",
        end:"top 30%",
    }
})

// SECTION 2 END

// SECTION 3 START
gsap.from("#section-3 #center-3",{
    opacity:0,
    y:50,
    duration:1.5,
    scrollTrigger:{
        trigger:"#section-3 #center-3",
        scroller:"body",
        start:"top 70%",
        end:"top 30%",
    }
})
gsap.from("#section-3 #form-box",{
    opacity:0,
    y:60,
    duration:2,
    stagger:0.4,
    scrollTrigger:{
        trigger:"#section-3 #form-box",
        scroller:"body",
        start:"top 70%",
        end:"top 30%",
    }
})
gsap.from("#section-3 .btn-3-box",{
    opacity:0,
    y:50,
    duration:1.5,
    scrollTrigger:{
        trigger:"#section-3 .btn-3-box",
        scroller:"body",
        start:"top 85%",
        end:"top 30%",
    }
})
// SECTION 3 END

// SECTION 4 START

gsap.from("#section-4 #center-4",{
    opacity:0,
    y:-60,
    duration:1.5,
    scrollTrigger:{
        trigger:"#section-4 #center-4",
        scroller:"body",
        start:"top 78%",
        end:"top 30%",
    }
})
gsap.from("#section-4 #contents-4",{
    scale:0,
    duration:3,
    scrollTrigger:{
        trigger:"#section-4 #contents-4",
        scroller:"body",
        start:"top 78%",
        end:"top 30%",
    }
})

// SECTION 4 END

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

