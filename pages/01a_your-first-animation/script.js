gsap.to(".card", {
    opacity: 1,
    scale: 1,
    duration: 5,
    onComplete: () => {
        gsap.to(".card", {
            y: -20,
            repeat: 5,
            yoyo: true,
            duration: 2,
            onComplete: () => {
                gsap.to(".card", {
                    x: 20,
                    yoyo: true,
                    duration: .5,
                    repeat: 2
                })
            }
        })
    }
});