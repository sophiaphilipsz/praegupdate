// Skjul header ved scroll ned, vis ved scroll op
(function() {
    const header = document.querySelector("header");
    let lastScroll = 0;
    window.addEventListener("scroll", function() {
        const current = window.scrollY;
        if (current > lastScroll && current > 80) {
            header.classList.add("skjult");
        } else {
            header.classList.remove("skjult");
        }
        lastScroll = current;
    });
})();

// topnav
function closeNav() {
    const nav = document.getElementById("Topnav");
    nav.classList.add("collapsing");
    setTimeout(function() {
        nav.classList.remove("responsive");
        nav.classList.remove("collapsing");
    }, 150);
}

function myFunction() {
    const nav = document.getElementById("Topnav");
    if (nav.classList.contains("responsive")) {
        closeNav();
    } else {
        nav.classList.add("responsive");
    }
}

document.addEventListener("click", function(event) {
    const nav = document.getElementById("Topnav");
    if (!nav.contains(event.target) && nav.classList.contains("responsive")) {
        closeNav();
    }
});

// Slideshow container
const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

if (slides && next && prev) {
    let index = 0;

    // Opret prikker
    const dotsContainer = document.createElement("div");
    dotsContainer.classList.add("slide-dots");
    slides.closest(".slideshow-container").appendChild(dotsContainer);

    slide.forEach(function(_, i) {
        const dot = document.createElement("span");
        dot.classList.add("dot");
        dotsContainer.appendChild(dot);
    });

    function getVisibleSlides() {
        return window.innerWidth <= 815 ? 1 : 3;
    }

    function updateSlider() {
        const slideWidth = slide[0].clientWidth;
        slides.style.transform = `translateX(-${index * slideWidth}px)`;

        const maxIndex = slide.length - getVisibleSlides();

        // Vis/skjul pile
        prev.style.display = index === 0 ? "none" : "block";
        next.style.display = index >= maxIndex ? "none" : "block";

        // Opdater prikker
        document.querySelectorAll(".dot").forEach(function(dot, i) {
            dot.classList.toggle("active", i === index);
        });
    }

    next.addEventListener("click", function() {
        const maxIndex = slide.length - getVisibleSlides();
        if (index < maxIndex) { index++; updateSlider(); }
    });

    prev.addEventListener("click", function() {
        if (index > 0) { index--; updateSlider(); }
    });

    // Swipe support
    let touchStartX = 0;
    slides.addEventListener("touchstart", function(e) {
        touchStartX = e.changedTouches[0].clientX;
    });
    slides.addEventListener("touchend", function(e) {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
            const maxIndex = slide.length - getVisibleSlides();
            if (diff > 0 && index < maxIndex) { index++; updateSlider(); }
            if (diff < 0 && index > 0) { index--; updateSlider(); }
        }
    });

    window.addEventListener("resize", updateSlider);
    updateSlider();
}


// Foldud tekstbokse
const knapper = document.querySelectorAll(".laesmere");

knapper.forEach(function(knap) {
    knap.addEventListener("click", function() {
        const tekstBox = knap.previousElementSibling;
        const isOpen = tekstBox.classList.contains("vis");

        if (isOpen) {
            const savedScroll = window.scrollY;
            tekstBox.style.maxHeight = "280px";
            tekstBox.classList.remove("vis");
            window.scrollTo(0, savedScroll);
            knap.innerHTML = `Læs mere <i class="fa-solid fa-arrow-down"></i>`;
        } else {
            tekstBox.style.maxHeight = tekstBox.scrollHeight + "px";
            tekstBox.classList.add("vis");
            knap.innerHTML = `Læs mindre <i class="fa-solid fa-arrow-up"></i>`;
        }
    });
});

function checkFoldud() {
    document.querySelectorAll(".foldud").forEach(function(boks) {
        const knap = boks.nextElementSibling;
        if (!knap) return;
        if (boks.scrollHeight <= 290) {
            knap.style.display = "none";
        } else {
            knap.style.display = "";
        }
    });
}
checkFoldud();
window.addEventListener("resize", checkFoldud);

// Auto-udvid foldud-sektion ved hash-navigation fra forsiden
if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
        const knap = target.querySelector('.laesmere');
        if (knap) {
            knap.click();
            setTimeout(function() {
                target.scrollIntoView({ behavior: 'smooth' });
            }, 50);
        }
    }
}


// Kontaktformular, skal stå nederst
// Initialiser EmailJS
emailjs.init("OhucI94L4GKAj0Iso");


// Formular submit
document
    .getElementById("kontakt-form")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    emailjs.sendForm(
        "service_atnb35j",
        "template_ywetgc4",
        this
    )
    .then(() => {

        alert("Besked sendt!");

        this.reset();

    })
    .catch((error) => {

        alert("Noget gik galt");

        console.log(error);

    });

});


// Quiz
if (document.getElementById('quiz-container')) {
// Spørgsmålene brugeren skal besvare i quizzen
const spørgsmål = [
    {
        tekst: "Hvilken branche passer dit brand til?",
        valg: ["Cafe & Restaurant", "Beauty", "Kunst", "Mode", "Fitness"]
    },
    {
        tekst: "Hvilken platform vil du fokusere mest på?",
        valg: ["Instagram", "TikTok", "YouTube"]
    },
    {
        tekst: "Hvad er dit mål på sociale medier?",
        valg: ["Flere kunder", "Flere følgere", "Mere engagement", "Sælge produkter", "Bygge community"]
    },
    {
        tekst: "Hvor ofte vil du poste?",
        valg: ["1-2 gange om ugen", "3-5 gange om ugen", "Hver dag"]
    }
];
// Data for hver branche og platform, som bruges til at generere det endelige resultat  
const brancheData = {
    "Cafe & Restaurant": {
        ideer: ["Behind the scenes", "Dagens ret", "Latte art videoer", "Kunde reaktioner", "En dag i caféen"],
        type: "Autentisk og indbydende indhold der viser atmosfæren"
    },
    "Beauty": {
        ideer: ["GRWM videoer", "Produktanmeldelser", "Before/after", "Makeup tutorials", "Hudpleje rutiner"],
        type: "Tutorials og transformations der inspirerer"
    },
    "Kunst": {
        ideer: ["Timelapse af kunst", "Process videoer", "Inspiration bag værket", "Studio setup", "Før/efter værker"],
        type: "Process og behind the scenes indhold"
    },
    "Mode": {
        ideer: ["Outfit inspiration", "Styling tips", "Pack orders with me", "Nye drops", "Street interviews"],
        type: "Visuelt stærkt og trendbaseret indhold"
    },
    "Fitness": {
        ideer: ["Træningsrutiner", "Meal prep", "Fitness tips", "Motivation videoer", "Progression billeder"],
        type: "Korte videoer med høj energi og motivation"
    }
};
// Data for hver platform, som bruges til at generere det endelige resultat
const platformData = {
    "Instagram": {
        posting: "3–5 gange om ugen",
        tips: ["Fokuser på æstetik og konsistens", "Brug Reels for mere rækkevidde", "Post på hverdage mellem 11–13", "Brug 5–10 relevante hashtags"]
    },
    "TikTok": {
        posting: "4–5 gange om ugen",
        tips: ["Brug trending lyde", "Post om aftenen", "Stærke hooks de første 3 sekunder", "Vis personlighed, ikke kun produkter."]
    },
    "YouTube": {
        posting: "1–2 gange om ugen",
        tips: ["Brug naturligt lys og god lyd", "Optimer titler og thumbnails", "Skab serier folk vender tilbage til.", "Engager med kommentarer for at skabe relationer"]
    }
};
// Objekt til at gemme brugerens svar og variabel til at holde styr på det aktive spørgsmål
const svar = {};
let aktivtSpørgsmål = 0;

// Funktion til at vise et spørgsmål baseret på dets index i spørgsmål arrayet
function visSpørgsmål(index) {
    const q = spørgsmål[index];
    const total = spørgsmål.length;

// Opdater progress bar og tekst
    document.getElementById('progress-fill').style.width = `${(index / total) * 100}%`;
    document.getElementById('progress-text').textContent = `Spørgsmål ${index + 1} af ${total}`;
    
// Generer HTML for det aktuelle spørgsmål og dets svarmuligheder, og opdater quiz-container med det    
    document.getElementById('quiz-container').innerHTML = `
        <div class="quiz-kort quiz-fade">
            <h2 class="quiz-spørgsmaal">${q.tekst}</h2>
            <div class="quiz-valg">
                ${q.valg.map((v, i) => `
                    <button class="quiz-option${svar[index] === i ? ' valgt' : ''}" onclick="vaelgSvar(${index}, ${i}, this)">
                        ${v}
                    </button> 
                `).join('')}
            </div>
            <div class="quiz-navigation">
                ${index > 0 ? `<button class="quiz-knap tilbage" onclick="forrige()">Tilbage</button>` : '<span></span>'}
                <button class="quiz-knap naeste${svar[index] !== undefined ? '' : ' inaktiv'}" id="naeste-knap" onclick="naeste()">
                    ${index === total - 1 ? 'Se dit resultat' : 'Næste'}
                </button>
            </div>
        </div>
    `;
}
// Funktion til at håndtere når en bruger vælger et svar, opdaterer svar objektet, markerer det valgte svar og aktiverer næste knap
function vaelgSvar(qi, oi, el) {
    svar[qi] = oi;
    document.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('valgt'));
    el.classList.add('valgt');
    const knap = document.getElementById('naeste-knap');
    if (knap) knap.classList.remove('inaktiv');
}
// Funktion til at gå til næste spørgsmål, eller vise resultatet hvis det var det sidste spørgsmål
function naeste() {
    if (svar[aktivtSpørgsmål] === undefined) return;
    aktivtSpørgsmål++;
    if (aktivtSpørgsmål >= spørgsmål.length) {
        visResultat();
    } else {
        visSpørgsmål(aktivtSpørgsmål);
    }
}
// Funktion til at gå tilbage til det forrige spørgsmål
function forrige() {
    if (aktivtSpørgsmål > 0) {
        aktivtSpørgsmål--;
        visSpørgsmål(aktivtSpørgsmål);
    }
}
// Funktion til at vise det endelige resultat baseret på brugerens svar, opdaterer progress baren og viser en personlig content strategi med anbefalinger og tips
function visResultat() {
    const branche = spørgsmål[0].valg[svar[0]];
    const platform = spørgsmål[1].valg[svar[1]];
    const maal = spørgsmål[2].valg[svar[2]];
    const bd = brancheData[branche];
    const pd = platformData[platform];
// Opdater progress bar til 100% og vis resultatet, skjul qui container og vis quiz result med det genererede indhold
    document.getElementById('progress-fill').style.width = '100%';
    document.getElementById('progress-text').textContent = 'Dit resultat';
    document.getElementById('quiz-container').classList.add('quiz-skjult');

// Resultatsektionen viser en oversigt over den anbefalede content strategi, ideer til content og tips til vækst på den valgte platform, samt knapper til at gemme resultatet som PDF eller tage quizzen igen
    const res = document.getElementById('quiz-result');
    res.classList.remove('quiz-skjult');
    res.innerHTML = `
        <div class="resultat-kort quiz-fade">
            <h2>Din content-strategi</h2>
            <p>${branche} · ${platform} · ${maal}</p> 
            <div class="resultat-sektion">
                <h3>Anbefalet posting</h3>
                <p>${pd.posting}</p>
            </div>
            <div class="resultat-sektion">
                <h3>Content-idéer</h3>
                <ul class="resultat-liste">
                    ${bd.ideer.map(i => `<li>${i}</li>`).join('')}
                </ul>
            </div>
            <div class="resultat-sektion">
                <h3>Tips til vækst på ${platform}</h3>
                <ul class="resultat-liste">
                    ${pd.tips.map(t => `<li>${t}</li>`).join('')}
                </ul>
            </div>
            <div class="resultat-handlinger">
                <button class="quiz-knap naeste" onclick="window.print()">Gem som PDF</button>
                <button class="quiz-knap tilbage" onclick="startOmigjen()">Tag quizzen igen</button>
            </div>
        </div>
    `;
}
// Funktion til at starte quizzen forfra, nulstiller svar og viser det første spørgsmål
function startOmigjen() {
    Object.keys(svar).forEach(k => delete svar[k]);
    aktivtSpørgsmål = 0;
    document.getElementById('quiz-result').classList.add('quiz-skjult');
    document.getElementById('quiz-container').classList.remove('quiz-skjult');
    visSpørgsmål(0);
}

visSpørgsmål(0);

}