// GSAP JS START
// SECTION 1 START
gsap.from("#section-1 #content-1",{
    scale:0,
    rotate:360,
    duration:2,
})
// SECTION 1 END
//   <!-- LEFT CONTENT START-->
gsap.from(".content h1",{
    opacity:0,
    y:-70,
    duration:2,
    scrollTrigger:{
        trigger:".content h1",
        scroller:"body",
        start:"top 50%",
        end:"top 30%",
    }
})
gsap.from(".content p",{
    opacity:0,
    y:-70,
    duration:2,
    scrollTrigger:{
        trigger:".content p",
        scroller:"body",
        start:"top 50%",
        end:"top 30%",
    }
})
gsap.from(".content .blog-image",{
    opacity:0,
    y:-70,
    duration:2,
    scrollTrigger:{
        trigger:".content .blog-image",
        scroller:"body",
        start:"top 50%",
        end:"top 30%",
    }
})
gsap.from(".content .after-image-text",{
    opacity:0,
    y:70,
    duration:2,
    stagger:0.5,
    scrollTrigger:{
        trigger:".content .after-image-text",
        scroller:"body",
        start:"top 50%",
        end:"top 30%",
    }
})
gsap.from(".content .image-text",{
    opacity:0,
    y:80,
    duration:2,
    scrollTrigger:{
        trigger:".content .image-text",
        scroller:"body",
        start:"top 50%",
        end:"top 30%",
    }
})
gsap.from(".sidebar .sidebar-box",{
    opacity:0,
    y:80,
    duration:2,
    scrollTrigger:{
        trigger:".sidebar .sidebar-box",
        scroller:"body",
        start:"top 50%",
        end:"top 30%",
    }
})
gsap.from(".sidebar-box h3",{
    opacity:0,
    x:120,
    stagger:1,
    duration:1.5,
    scrollTrigger:{
        trigger:".sidebar-box h3",
        scroller:"body",
        start:"top 50%",
        end:"top 30%",
    }
})
gsap.from(".sidebar-box .recent-post",{
    opacity:0,
    y:70,
    stagger:1,
    duration:1.5,
    scrollTrigger:{
        trigger:".sidebar-box .recent-post",
        scroller:"body",
        start:"top 60%",
        end:"top 30%",
    }
})
gsap.from(".sidebar-box .tag-cloud",{
    opacity:0,
    x:100,
    stagger:1,
    duration:1.5,
    scrollTrigger:{
        trigger:".sidebar-box .tag-cloud",
        scroller:"body",
        start:"top 60%",
        end:"top 30%",
    }
})
//   <!-- LEFT CONTENT END -->