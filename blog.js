// GSAP JS START
// SECTION 1 START
gsap.from("#section-1 #content-1",{
    scale:0,
    rotate:360,
    duration:2,
})
// SECTION 1 END
//  <!-- LEFT BLOG AREA START -->
gsap.from(".posts .post",{
    opacity:0,
    y:70,
    stagger:1,
    duration:1.5,
    scrollTrigger:{
        trigger:".posts .post",
        scroller:"body",
        start:"top 60%",
        end:"top 30%",
    }
})
gsap.from(".blog-posts .post",{
    opacity:0,
    y:70,
    stagger:0.9,
    duration:1.5,
    scrollTrigger:{
        trigger:".blog-posts .post",
        scroller:"body",
        start:"top 62%",
        end:"top 30%",
    }
})
gsap.from(".blogs .post",{
    opacity:0,
    y:70,
    stagger:0.8,
    duration:1.5,
    scrollTrigger:{
        trigger:".blogs .post",
        scroller:"body",
        start:"top 60%",
        end:"top 30%",
    }
})
//  <!-- LEFT BLOG AREA END -->
//  <!-- RIGHT BLOG AREA START -->
gsap.from(".sidebar .widget",{
    opacity:0,
    y:70,
    stagger:1,
    duration:1.5,
    scrollTrigger:{
        trigger:".sidebar .widget",
        scroller:"body",
        start:"top 60%",
        end:"top 30%",
    }
})
gsap.from(".sidebar .recent-post",{
    opacity:0,
    y:70,
    stagger:1,
    duration:1.5,
    scrollTrigger:{
        trigger:".sidebar .recent-post",
        scroller:"body",
        start:"top 60%",
        end:"top 30%",
    }
})
gsap.from(".sidebar h3",{
    opacity:0,
    x:120,
    stagger:1,
    duration:1.5,
    scrollTrigger:{
        trigger:".sidebar h3",
        scroller:"body",
        start:"top 50%",
        end:"top 30%",
    }
})
gsap.from(".sidebar .side-box",{
    opacity:0,
    y:70,
    stagger:1,
    duration:1.5,
    scrollTrigger:{
        trigger:".sidebar .side-box",
        scroller:"body",
        start:"top 60%",
        end:"top 30%",
    }
})

//  <!-- RIGHT BLOG AREA END -->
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