/*
-Fonts are loaded in the css. They are built using transfonter.org using these characters:
0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz‘’“”"'!?#$¢£%&*-+=;:,.~«»ÄÖÜäöüß€ÑñÁÉÍÓÚáéíóú¿¡
-SVG Images are loaded dynamically from the data
-GSAP library is loaded from public CDN
-CSS styles are loaded in the html
-The main.js file (this file) is preloaded in index.html before the closing body tag
*/
/**
 * MARK: 💾Data
 * This variable has all the templating data
 */
const data = {
    f2_bg: "assets/img1.webp",
    yellow_object_svg: "assets/corner.svg",
    logo_svg: "assets/logo.svg",
    logo2_svg: "assets/logo2.png",
    f2_hdl: "Envía dinero<br><i>directo</i> a Yape <br>en Perú.",
    f3_sub: "¡Solo necesitas el celular de tu <br> destinatario! Tu dinero llega <br>en minutos*",
    f4_legal_txt: "* Western Union gana dinero con el cambio de divisas. Los tiempos de entrega pueden variar.",
    cta_txt: "Envía dinero",
    duration: "10"
};


/*Animation*/
const setup = () => {
    gsap.set("#yellow_object_svg", {scale: 2.3, x: -595, y: 121});
    gsap.set("#cta", {scale: 0});
    gsap.set("#f3_sub", {x: -300});
    gsap.set("#logo2_svg,#f4_legal_txt,#sl", {opacity: 0});
};
const animation = tl => {
    tl
    /* 🎬 LABELS */
    .addLabel("FRAME1_ENTER", 0)
    .addLabel("FRAME1_EXIT",  "FRAME1_ENTER+=0.5")
    .addLabel("FRAME2_ENTER", "FRAME1_EXIT+=0.5")
    .addLabel("FRAME2_EXIT",  "FRAME2_ENTER+=3")
    .addLabel("FRAME3_ENTER", "FRAME2_EXIT+=0.5")
    .addLabel("FRAME3_EXIT", "FRAME3_ENTER+=3")
    .addLabel("FRAME4_ENTER", "FRAME3_EXIT+=0.5")
    /* 🎞️ PLAY ANIMATION */
    .to("#f2_bg", {y: 175, x:-20, scale:.72, duration: 10, ease: "sine.in"}, "FRAME1_ENTER" )
    .to("#yellow_object_svg", {delay:0,duration: .3, x: -482, ease:"power1.in"},"FRAME2_ENTER" )
    .to("#yellow_object_svg", {delay:0,duration: .5, scale: 3, x: -600, y: 305, ease:"power1.out"},">" )
    .to(".masked-line > span > span", {yPercent: -100, ease: "circ.out", duration: 0.5 , stagger: 0.15}, "FRAME2_ENTER+=.5" )
    .to("#yellow_object_svg", {delay:0, duration: .7, scale: 3, x: -600, y: 384, ease: "power1.inOut"},"FRAME3_ENTER" )
    .to("#f3_sub", {x: 0, y: 0, rotation: 0, opacity: 1}, "FRAME3_ENTER+=0.3" )
    .to("#yellow_object_svg", {delay:0, duration: .7, scale: 3, x: -600, y: 435, ease: "power1.inOut"},"FRAME4_ENTER" )
    .to("#logo2_svg,#f4_legal_txt,#sl", {opacity: 1}, "FRAME4_ENTER+=0.5" )
    .to("#cta", {xPercent: 0, yPercent: 0, scale: 1, rotation: 0, opacity: 1}, "FRAME4_ENTER+=0.7" )
    .to("#cta", {keyframes:{
        "0%":{scale: 1},
        "50%":{scale: 1.05},
        "100%":{scale: 1}
    }, ease:"power1.inOut",repeat: 1, duration:0.5 }, ">" )
    //.call(onHover, ["grow"], ">")
    /** */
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

/* ---------- Helpery ---------- */

// Dla każdego elementu pasującego do selektora szuka wpisu w `data` o tym samym id.
// Jeśli jest – wywołuje `apply(el, value)`, jeśli nie – ostrzega w konsoli.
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

// Dzieli zawartość elementu po <br> i każdą linię opakowuje w HTML zwrócony przez `wrapLine`
const wrapLines = (el, wrapLine) => {
    el.innerHTML = el.innerHTML.split("<br>").map(wrapLine).join("");
};

/* ---------- Przygotowanie treści ---------- */

// Wstawia <img> z grafiką SVG (ścieżka z `data`) do każdego elementu z id zawierającym "_svg"
const preloadSVGs = () => {
    fillFromData("[id*=_svg]", (el, src) => {
        const img = document.createElement("img");
        img.src = src;
        el.appendChild(img);
    });
};

// Wstawia teksty (HTML) z `data` do elementów z id zawierającym _var, _txt, _hdl lub _sub
const populateData = () => {
    fillFromData("[id*=_var],[id*=_txt],[id*=_hdl],[id*=_sub]", (el, html) => {
        el.innerHTML = html;
    });
};

// Ustawia tło oraz przygotowuje strukturę HTML pod animacje tekstu
const setLayout = () => {
    // Tło banera (obrazek z data.f2_bg)
    const bgImage = data?.f2_bg;
    if (bgImage) {
        document.getElementById("f2_bg").style.backgroundImage = `url('${bgImage}')`;
    }

    // .line-by-line: każda linia (rozdzielona <br>) trafia do osobnego <span>,
    // dzięki czemu można ją animować osobno, np. .to(".line-by-line > span", {...})
    const lineByLine = document.querySelector(".line-by-line");
    if (lineByLine) {
        wrapLines(lineByLine, line => `<span style="display: inline-block;">${line}</span>`);
    }

    // .masked-line: każda linia dostaje dwa zagnieżdżone <span> (maska + ruchomy tekst),
    // dzięki czemu tekst może "wyjeżdżać" spod maski (style w styles.css)
    const maskedLine = document.querySelector(".masked-line");
    if (maskedLine) {
        wrapLines(maskedLine, line => `<span><span>${line}</span></span>`);
    }
};

/* ---------- Start animacji ---------- */

// Ustawia stan początkowy, buduje timeline GSAP, wymusza jego długość i pokazuje baner
const startAd = () => {
    setup();

    const tl = gsap.timeline();
    animation(tl);

    // Rozciąga/skraca timeline do czasu z data.duration (obecnie 10 s)
    tl.duration(Number(data.duration));

    // Baner startuje ukryty (visibility: hidden), żeby uniknąć FOUC
    document.getElementById("banner").style.visibility = "visible";
};

/*
MARK: onHover CTA
Jak używać:
    tl.call(onHover, ["grow"], ">")
    tl.call(onHover, ["slide-arrow", "#frame5-cta", "#myClickTag", 5], "+=0.5");
*/

// Efekty hover: [efekt] -> właściwości GSAP. Efekt "reset-<nazwa>" przywraca stan po zjechaniu myszką.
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

// Podpina animację elementu (domyślnie #cta) pod najechanie/zjechanie myszką na obszar klikalny
const onHover = (type, selector, target, val) => {
    const elem = selector || "#cta";
    const effects = getHoverEffects(val);
    const effect = effects[type] || effects.grow;
    const resetEffect = effects[`reset-${type}`] || effects.reset;

    const hover = gsap.timeline({ defaults: { duration: 0.3, ease: "power2.out" } });

    // Zakłada istnienie elementu #clickarea (lub podanego targetu) przykrywającego cały baner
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

/* ---------- Inicjalizacja ---------- */

// Czeka, aż biblioteka GSAP (z CDN) będzie dostępna, i dopiero wtedy startuje animację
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
