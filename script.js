let tl = gsap.timeline();
let tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".sec2",
        scroller: "body",
        start: "top 85%",
        end: "top -50%",
        scrub: 3,
    }
})
let tl3 = gsap.timeline({
    scrollTrigger: {
        trigger: ".sec3",
        scroller: "body",
        start: "top 90%",
        end: "top -20%",
        scrub: 2,
    }
})
let tl4 = gsap.timeline({
    scrollTrigger: {
        trigger: ".sec4",
        scroller: "body",
        start: "top 90%",
        end: "top 20%",
        scrub: 2,
    }
})
function section1Animation() {
    tl.from(".sec1 nav h1 , .sec1 nav h4 , .sec1 nav button", {
        y: -35,
        opacity: 0,
        duration: 0.25,
        stagger: 0.18
    })

    tl.from(".sec1 .landingPage .content h1 , .sec1 .landingPage .content p", {
        x: -40,
        duration: 0.65,
        opacity: 0,
        stagger: 0.25
    }, "-=1");
    tl.from(".sec1 .landingPage .content button", {
        y: 45,
        duration: 0.80,
        opacity: 0
    }, "-=1")
    tl.from(".sec1 .landingPage .img img", {
        x: 40,
        duration: 0.65,
        opacity: 0,
    }, "-=1")

    tl.from(".sec1 .logos img", {
        y: -50,
        opacity: 0,
        duration: 0.60,
        stagger: 0.25
    }, "-=1")
}
function section2Animation() {
    tl2.from(".sec2 .heading h2 , .sec2 .heading p", {
        x: -40,
        opacity: 0,
        stagger: 0.3
    })

    tl2.from(".sec2 .container .card.left#line1", {
        x: -400,
        duration: 1,
        opacity: 0
    }, "anim1")
    tl2.from(".sec2 .container .card.right#line1", {
        x: 400,
        duration: 1,
        opacity: 0
    }, "anim1")

    tl2.from(".sec2 .container .card.left#line2", {
        x: -400,
        duration: 1,
        opacity: 0
    }, "anim2")
    tl2.from(".sec2 .container .card.right#line2", {
        x: 400,
        duration: 1,
        opacity: 0
    }, "anim2")

    tl2.from(".sec2 .container .card.left#line3", {
        x: -400,
        duration: 1,
        opacity: 0
    }, "anim3")
    tl2.from(".sec2 .container .card.right#line3", {
        x: 400,
        duration: 1,
        opacity: 0
    }, "anim3")
}
function section3Animation(){
    tl3.from(".sec3 .info .content h2 , .sec3 .info .content p , .sec3 .info .content button",{
        y : -40,
        opacity : 0 ,
        duration : 0.40,
        stagger : 0.10, 
    }),
    tl3.from(".sec3 .info .img img",{
        y : 40,
        opacity : 0,
        duration : 0.70
    },"-=1")
}
function section4Animation(){
    tl4.from(".sec4 .heading h2 , .sec4 .heading p",{
        x: -40,
        opacity: 0,
        stagger: 0.3
    })
    tl4.from(".sec4 .container .case-card",{
        x : -60,
        opacity : 0,
        duration : 0.65,
        stagger : 0.45
    })
    tl4.from(".sec4 .container .case-card h5 i",{
        rotate : 60
    })
}
section1Animation();
section2Animation();
section3Animation();
section4Animation();