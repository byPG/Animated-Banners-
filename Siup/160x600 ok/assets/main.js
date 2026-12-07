/* Elements */
const data = {
    // mainIMG1: "assets/img1.webp",
    // mainIMG2: "assets/img2.webp",
    mainIMG3: "assets/img3.webp",
    logoSvg: "assets/logo.svg", 
    captionTxt: "malinka + limonka",
    mainTxt: "Woda.",
    mainTxt2: "Lód.",
    mainTxt3: "Siup!",
    mainTxt4: "Woda.<br> Lód.<br> <span style='color: #ffc39b;'>Siup!</span>",
    // dotSvg: "assets/kropka.svg",
    subTxt: "Syrop malinowy<br> z limonką",
    ctaTxt: "Wybierz smak",
    duration: 12
};

/* Animation */
const setup = () => {
    gsap.set(["#mainTxt4", "#subTxt", "#mainIMG3"], {opacity: 0});
    gsap.set("#mainIMG2", {clipPath: "circle(0% at 50% 100%)"});
    gsap.set(["#mainTxt", "#mainTxt2", "#mainTxt3"], {x: 160});
    gsap.set("#cta", {scale:0});
};

const animation = tl => {
    tl
    .addLabel("INTRO", 0)
    .addLabel("INTRO2", 0.5)
    .addLabel("INTRO3", 1)
    .addLabel("HEADLINE", 1.6)
    .addLabel("SUBLINE", 1.7)
    .addLabel("CTA", 3)
    
    .to("#mainTxt", {x: 0, duration: 0.1, ease: "power.inOut"}, "INTRO")
    .to("#mainTxt", {delay: 0.4, x: -160, duration: 0.1, ease: "power.inOut"})
    .to("#mainTxt2", {x: 0, duration: 0.1, ease: "power.inOut"}, "INTRO2")
    .to("#mainTxt2", {delay: 0.4, x: -160, duration: 0.1, ease: "power.inOut"})
    .to("#mainTxt3", {x: 0, duration: 0.1, ease: "power.inOut"}, "INTRO3")
    .to("#mainTxt3", {delay: 0.4, x: -160, duration: 0.1, ease: "power.inOut"})
    .to(["#logoSvg"], {opacity: 0, duration: 0.1}, "INTRO3+=0.3")
    .to(["#mainTxt4", "#subTxt", "#mainIMG3"], {opacity: 1, duration: 0.2}, "HEADLINE")
    // .to("#mainTxt.masked-line > span > span", {yPercent: -100, stagger: 0.15, duration: 0.3}, "FRAME2_ENTER+=0.5" )
    // .to("#mainIMG2", {clipPath: "circle(150% at 50% 100%)", duration: 1}, "FRAME3_ENTER" )
    // .to("#subTxt.masked-line > span > span", {yPercent: -100, stagger: 0.15, duration: 0.3}, "FRAME4_ENTER-=0.5" )
    .to("#cta", {scale: 1, duration: 0.3, ease: "back.out(1.5)"}, "SUBLINE" )
    .to("#cta", {keyframes:{
        "0%":{scale: 1},
        "50%":{scale: 1.05},
        "100%":{scale: 1}
    }, ease:"power1.inOut", repeat: 1, duration:0.5 }, ">" )

};

/**
 * Text sizing automation
 * dictionary has the length as key and an object with font-size and line-height
 */
const lineByLineDict = {
    "14": {fs: 20, lh: 35}
}
const subDict = {
    "8" : {fs: 20, lh: 20},
    "11": {fs: 20, lh: 20},
    "15": {fs: 20, lh: 20}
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

/* ---------- Content preparation ---------- */
// Inserts an <img> with the SVG (path from `data`) into every element whose id contains "Svg"
const preloadSVGs = () => {
    fillFromData("[id*=Svg]", (el, src) => {
        const img = document.createElement("img");
        img.src = src;
        el.appendChild(img);
    });
};
// Set the background of each image layer using its matching data key.
const preloadImgs = () => {
    fillFromData('[id^="mainIMG"], [id*="_img"], #mainImg', (el, src) => {
        el.style.backgroundImage = `url("${src}")`;
    });
};

// Inserts text (HTML) from `data` into every element whose id contains "Txt" (mainTxt, subTxt, legalTxt, ctaTxt)
const populateData = () => {
    fillFromData("[id*=Txt]", (el, html) => {
        el.innerHTML = html;
    });
};

// Build the headline masks.
const setLayout = () => {
    // .masked-line: split the text on <br> and wrap every line in two nested <span>s:
    // the outer one is the mask, the inner one is the text that slides in from below
    // (styles in styles.css, slide-in animation in animation())
    const maskedLine = document.querySelector(".masked-line");
    if (maskedLine) {
        maskedLine.innerHTML = maskedLine.innerHTML
            .split("<br>")
            .map(line => `<span><span>${line}</span></span>`)
            .join("");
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
preloadImgs();
populateData();
setLayout();
window.onload = checkGSAPisReady;