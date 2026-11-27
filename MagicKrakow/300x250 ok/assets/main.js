/* Elements */
const data = {
    mainImg: "assets/img1.webp",
    objectSvg: "assets/panel.svg",
    logoSvg: "assets/logo.svg",
    mainTxt: "Wysiądź<br> przystanek<br> <i style=\"font-weight: 400; font-style: italic;\">dalej.</i>",
    subTxt: "Odkryj miejsca, <br> które zwykle mijasz.",
    // legalTxt: "* Lorem ipsum...",
    ctaTxt: "Zobacz trasę",
    duration: 10
};

/*Animation*/
const setup = () => {
    gsap.set("#objectSvg", {x: -180, scale: 1.7});
    gsap.set("#cta", {scale: 0});
    gsap.set("#mainImg", {scale: 1.5, x: -40});
    gsap.set("#subTxt", {x: -300});
    gsap.set("#mainTxtCopy", {scale: .6, x: 0, y: -4, opacity: 0});
};
const animation = tl => {
    tl
    // Each label marks the time where that step actually starts
    .addLabel("INTRO", 0)
    .addLabel("HEADLINE", 1)
    .addLabel("SUBLINE", 1.5)
    .addLabel("CTA", 2.5)

    .to("#objectSvg", {scale: 1.3, duration: .4, x: 20, ease:"power1.in"},"INTRO+=0.5" )
    .to("#mainImg", {y: 3, x: 30, scale:1.1, duration: .6, ease: "sine.in"}, "INTRO+=0.5" )
    .to(".masked-line > span > span", {yPercent: -100, ease: "circ.out", duration: 0.5 , stagger: 0.15}, "HEADLINE" )
    .to("#mainTxtCopy", {duration: .5, opacity: 1, ease: "power1.inOut"},"HEADLINE" )
    .to("#subTxt", {x: 0, y: 0, rotation: 0, opacity: 1}, "SUBLINE" )
    .to("#cta", {xPercent: 0, yPercent: 0, scale: 1, rotation: 0, opacity: 1}, "CTA" )
    .to("#cta", {keyframes:{
        "0%":{scale: 1},
        "50%":{scale: 1.05},
        "100%":{scale: 1}
    }, ease:"power1.inOut",repeat: 1, duration:0.5 }, ">" )
}; 
/**
 * Text sizing automation
 * dictionary has the length as key and an object with font-size and line-height
 */
const lineByLineDict = {
    "999": {fs: 24, lh: 30}
}
const subDict = {
    "999" : {fs: 20, lh: 20}
}
/* Code */

// For every element matching the selector, looks up the entry in `data` with the same id.
// If found - calls `apply(el, value)`, otherwise warns in the console.
const fillFromData = (selector, apply) => {
    document.querySelectorAll(selector).forEach(el => {
        const value = data[el.id];
        if (value !== undefined) {
            apply(el, value);
        } else {
            console.warn(`No data found for <div id="${el.id}"></div>`);
        }
    });
};

// Splits the element's content on <br> and wraps each line in the HTML returned by `wrapLine`
const wrapLines = (el, wrapLine) => {
    el.innerHTML = el.innerHTML.split("<br>").map(wrapLine).join("");
};


/* ---------- Content preparation ---------- */
// Inserts an <img> with the SVG (path from `data`) into every element whose id contains "Svg"
const preloadSVGs = () => {
    fillFromData("[id*=Svg]", (el, src) => {
        const img = document.createElement("img");
        img.src = src;
        el.appendChild(img);
    });
};

// Inserts text (HTML) from `data` into every element whose id contains "Txt" (mainTxt, subTxt, legalTxt, ctaTxt)
const populateData = () => {
    fillFromData("[id*=Txt]", (el, html) => {
        el.innerHTML = html;
    });
};

// Sets the background image and prepares the HTML structure for text animations
const setLayout = () => {
    // Banner background (image from data.mainImg)
    const bgImage = data?.mainImg;
    if (bgImage) {
        document.getElementById("mainImg").style.backgroundImage = `url('${bgImage}')`;
    }

    // .line-by-line: each line (split on <br>) goes into its own <span>,
    // so it can be animated separately, e.g. .to(".line-by-line > span", {...})
    const lineByLine = document.querySelector(".line-by-line");
    if (lineByLine) {
        wrapLines(lineByLine, line => `<span style="display: inline-block;">${line}</span>`);
    }

    // .masked-line: each line gets two nested <span>s (mask + moving text),
    // so the text can slide out from under the mask (styles in styles.css)
    const maskedLine = document.querySelector(".masked-line");
    if (maskedLine) {
        wrapLines(maskedLine, line => `<span><span>${line}</span></span>`);
    }
};


/* ---------- Animation start ---------- */

// Sets the initial state, builds the GSAP timeline, forces its length and shows the banner
const startAd = () => {
    setup();

    const tl = gsap.timeline();
    animation(tl);

    // Stretches/shrinks the timeline to data.duration (currently 10 s)
    tl.duration(Number(data.duration));

    // The banner starts hidden (visibility: hidden) to avoid FOUC
    document.getElementById("banner").style.visibility = "visible";
};


// Hover effects: [effect] -> GSAP properties. An effect named "reset-<name>" restores the state on mouse out.
const getHoverEffects = val => ({
    grow:               { scale: val || 1.05 },
    shrink:             { scale: val || 0.95 },
    up:                 { y: val ? -val : -5 },
    down:               { y: val || 5 },
    "slide-arrow":      { x: val || 5 },
    reset:              { x: 0, y: 0, scale: 1 },
    "fade-out":         { opacity: 0 },
    "reset-fade-out":   { opacity: 1 },
    "fade-in":          { opacity: 1 },
    "reset-fade-in":    { opacity: 0 },
    pulse:              { scale: 1.1, repeat: 1, yoyo: true, duration: 0.1 },
    saturate:           { filter: `saturate(${val || 0})` },
    "reset-saturate":   { filter: "saturate(1)" },
    bright:             { filter: `brightness(${val || 1.5})` },
    "reset-bright":     { filter: "brightness(1)" },
    hue:                { filter: `hue-rotate(${val ? val * 360 : 180}deg)` },
    "reset-hue":        { filter: "hue-rotate(0deg)" },
    invert:             { filter: `invert(${val || 1})` },
    "reset-invert":     { filter: "invert(0)" }
});


// Attaches an animation of the element (default #cta) to mouse over/out of the click area
const onHover = (type, selector, target, val) => {
    const elem = selector || "#cta";
    const effects = getHoverEffects(val);
    const effect = effects[type] || effects.grow;
    const resetEffect = effects[`reset-${type}`] || effects.reset;

    const hover = gsap.timeline({ defaults: { duration: 0.3, ease: "power2.out" } });

    // Assumes an element #clickarea (or the given target) that covers the whole banner
    const clickArea = document.querySelector(target) || document.querySelector("#clickarea");

    clickArea.addEventListener("mouseover", evt => {
        evt.stopPropagation();
        hover.to(elem, effect);
    });
    clickArea.addEventListener("mouseout", evt => {
        evt.stopPropagation();
        hover.to(elem, resetEffect);
    });
};

/* ---------- Initialization ---------- */

// Waits until the GSAP library (from the CDN) is available, then starts the animation
const checkGSAPisReady = () => {
    if (window.gsap) {
        startAd();
    } else {
        setTimeout(checkGSAPisReady, 50);
    }
};

preloadSVGs();
populateData();
setLayout();
window.onload = checkGSAPisReady;