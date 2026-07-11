/*=========================================
PREET RAJPUT PORTFOLIO
SCRIPT.JS
=========================================*/

/*=========================
REMOVE LOADER
=========================*/

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {

        loader.style.opacity = "0";

        loader.style.transition = "1s";

        setTimeout(() => {

            loader.style.display = "none";

        }, 1000);

    }

});

/*=========================
ACTIVE NAVBAR
=========================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.classList.add("active");

    } else {

        header.classList.remove("active");

    }

});

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
    });

    document.querySelectorAll(".mobile-menu a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
        });
    });
}

/*=========================
SCROLL PROGRESS
=========================*/

const progress = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {

    const total =

        document.documentElement.scrollHeight -

        window.innerHeight;

    const value =

        (window.scrollY / total) * 100;

    if (progress) {

        progress.style.width = value + "%";

    }

});

/*=========================
BACK TO TOP
=========================*/

const topBtn = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 500) {

        topBtn.classList.add("active");

    } else {

        topBtn.classList.remove("active");

    }

});

if (topBtn) {

    topBtn.onclick = () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    };

}

/*=========================
COUNTERS
=========================*/

const counters = document.querySelectorAll(".counter");
let countersAnimated = false;

if (typeof IntersectionObserver !== "undefined") {
    const countersObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !countersAnimated) {
            countersAnimated = true;
            counters.forEach(counter => {
                const target = +counter.dataset.target;
                let count = 0;
                const speed = 30;
                const update = () => {
                    count += Math.ceil(target / 60);
                    if (count >= target) {
                        counter.innerHTML = target;
                    } else {
                        counter.innerHTML = count;
                        setTimeout(update, speed);
                    }
                };
                update();
            });
        }
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        countersObserver.observe(statsSection);
    }
}

/*=========================
REVEAL
=========================*/

const reveals = document.querySelectorAll(

    ".reveal,.reveal-left,.reveal-right,.scale-up"

);

function reveal() {

    reveals.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 120) {

            el.classList.add("active");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

/*=========================
MAGNETIC BUTTON
=========================*/

document.querySelectorAll(

    ".primary-btn,.secondary-btn"

).forEach(btn => {

    btn.addEventListener("mousemove", (e) => {

        const rect = btn.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        btn.style.transform =

            `translate(${(x - rect.width / 2) / 10}px,

${(y - rect.height / 2) / 10}px)`;

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "translate(0,0)";

    });

});



/*=========================
TYPEWRITER
=========================*/

const typing = document.querySelector(".typing");

if (typing) {

    const words = [

        "AI Developer",

        "Web Designer",

        "Automation Expert",

        "Freelancer"

    ];

    let word = 0;

    let char = 0;

    let deleting = false;

    function type() {

        let current = words[word];

        if (!deleting) {

            typing.textContent = current.substring(0, char++);

        } else {

            typing.textContent = current.substring(0, char--);

        }

        if (!deleting && char === current.length + 1) {

            deleting = true;

            setTimeout(type, 1200);

            return;

        }

        if (deleting && char === 0) {

            deleting = false;

            word = (word + 1) % words.length;

        }

        setTimeout(type, deleting ? 60 : 120);

    }

    //type();

}

/*=========================
LENIS SMOOTH SCROLL
=========================*/

let lenis;

if (typeof Lenis !== "undefined") {
    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: "vertical",
        gestureDirection: "vertical",
        mouseMultiplier: 1,
        touchMultiplier: 2,
        infinite: false,
    });

    // Keep GSAP ScrollTrigger in sync with Lenis' smooth scroll
    if (typeof ScrollTrigger !== "undefined") {
        lenis.on("scroll", ScrollTrigger.update);
    }

    // Drive Lenis off GSAP's ticker instead of a separate rAF loop —
    // this is what gives Dreamers Designs its buttery, in-sync feel
    // when Lenis scroll and GSAP animations run together.
    if (typeof gsap !== "undefined") {
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
    } else {
        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }
} else {
    console.warn("Lenis not loaded — smooth scroll disabled. Check the CDN script tag in index.html.");
}

/*=========================
THREE.JS BACKGROUND
=========================*/

if (typeof THREE !== "undefined") {
    const container = document.getElementById("three-container");
    if (container) {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 30;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(renderer.domElement);

        // Create Particles
        const particlesGeometry = new THREE.BufferGeometry();
        const particlesCount = 600;
        const posArray = new Float32Array(particlesCount * 3);

        for (let i = 0; i < particlesCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 120;
        }
        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

        const material = new THREE.PointsMaterial({
            size: 0.15,
            color: 0xff1b45, // Primary color
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });

        const particlesMesh = new THREE.Points(particlesGeometry, material);
        scene.add(particlesMesh);

        // Mouse interaction
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;

        document.addEventListener('mousemove', (event) => {
            mouseX = (event.clientX - windowHalfX);
            mouseY = (event.clientY - windowHalfY);
        });

        const clock = new THREE.Clock();

        function animate() {
            requestAnimationFrame(animate);
            const elapsedTime = clock.getElapsedTime();

            targetX = mouseX * 0.001;
            targetY = mouseY * 0.001;

            particlesMesh.rotation.y += 0.0005;
            particlesMesh.rotation.x += 0.0002;

            // Parallax effect
            particlesMesh.rotation.y += 0.05 * (targetX - particlesMesh.rotation.y);
            particlesMesh.rotation.x += 0.05 * (targetY - particlesMesh.rotation.x);

            // Wave effect
            const positions = particlesGeometry.attributes.position.array;
            for (let i = 0; i < particlesCount; i++) {
                const i3 = i * 3;
                const x = positions[i3];
                // subtle movement
                positions[i3 + 1] += Math.sin(elapsedTime * 0.5 + x) * 0.01;
            }
            particlesGeometry.attributes.position.needsUpdate = true;

            renderer.render(scene, camera);
        }
        animate();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
}

/*=========================
GSAP ANIMATIONS
=========================*/

if (typeof gsap !== "undefined") {
    // Initial hero animations with delay for loader
    gsap.from(".hero-left", {
        x: -120,
        opacity: 0,
        duration: 1.2,
        delay: 1.2
    });

    gsap.from(".hero-right", {
        x: 120,
        opacity: 0,
        duration: 1.2,
        delay: 1.4
    });

    gsap.from("header", {
        y: -80,
        opacity: 0,
        duration: 1,
        delay: 1.6
    });
}

/*=========================
FORMSPREE AJAX SUBMIT
=========================*/

const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');

if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;

        const data = new FormData(contactForm);

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                submitBtn.innerHTML = 'Message Sent Successfully <i class="fas fa-check" style="margin-left: 5px;"></i>';
                submitBtn.style.background = '#10b981';
                submitBtn.style.color = '#fff';
                submitBtn.style.borderColor = '#10b981';
                contactForm.reset();
            } else {
                submitBtn.innerHTML = 'Oops! There was a problem.';
                submitBtn.disabled = false;
            }
        } catch (error) {
            submitBtn.innerHTML = 'Oops! There was a problem.';
            submitBtn.disabled = false;
        }
    });
}

/*=========================
END
=========================*/