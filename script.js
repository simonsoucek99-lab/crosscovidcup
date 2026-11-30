// ============================================================
// CROSS COVID CUP — DATA, VÝSLEDKY, ACCORDION & NAVIGACE
// ============================================================

// Souřadnice pro Kolo 1 (Větrná osma) z reálného GPX
const kolo1TrackPoints = [[50.033913, 14.332908], [50.034161, 14.332818], [50.03449, 14.332675], [50.034697, 14.332557], [50.034813, 14.332476], [50.034923, 14.332369], [50.035246, 14.332037], [50.035395, 14.331901], [50.035505, 14.33174], [50.035528, 14.33174], [50.035528, 14.33174], [50.03554, 14.33174], [50.035465, 14.331515], [50.035402, 14.331335], [50.035355, 14.331121], [50.035298, 14.330887], [50.035246, 14.330528], [50.035188, 14.32997], [50.035147, 14.329727], [50.035119, 14.329549], [50.035009, 14.32892], [50.034952, 14.32856], [50.034934, 14.328354], [50.034923, 14.327949], [50.034888, 14.327706], [50.034888, 14.327706], [50.034744, 14.327796], [50.034582, 14.327868], [50.034097, 14.328029], [50.033959, 14.328057], [50.033792, 14.328057], [50.033745, 14.328057], [50.033716, 14.328048], [50.033694, 14.328021], [50.033682, 14.327976], [50.033619, 14.327815], [50.03348, 14.327463], [50.033399, 14.327257], [50.033353, 14.327113], [50.033318, 14.32696], [50.033289, 14.3268], [50.033232, 14.326421], [50.033186, 14.326117], [50.033174, 14.325937], [50.033169, 14.325767], [50.033174, 14.325694], [50.033174, 14.325694], [50.033041, 14.325631], [50.032937, 14.325587], [50.032834, 14.325587], [50.032713, 14.325614], [50.032637, 14.325658], [50.032493, 14.325748], [50.032412, 14.325775], [50.032332, 14.325794], [50.032268, 14.325748], [50.032222, 14.325712], [50.032188, 14.325622], [50.032141, 14.325497], [50.032095, 14.325362], [50.032009, 14.325012], [50.03198, 14.324876], [50.031974, 14.324689], [50.031951, 14.324427], [50.031951, 14.324104], [50.031951, 14.323897], [50.031957, 14.323826], [50.031957, 14.323503], [50.031962, 14.323323], [50.03198, 14.323215], [50.03202, 14.323125], [50.03206, 14.323062], [50.03217, 14.322928], [50.032188, 14.322874], [50.032199, 14.322838], [50.032199, 14.322838], [50.032205, 14.322819], [50.032222, 14.322739], [50.032199, 14.322272], [50.032193, 14.322047], [50.03221, 14.321913], [50.032228, 14.321823], [50.032251, 14.32176], [50.032349, 14.321544], [50.032383, 14.321436], [50.032436, 14.321266], [50.032534, 14.320861], [50.032649, 14.320467], [50.032701, 14.320314], [50.032764, 14.320169], [50.032845, 14.320089], [50.032926, 14.320018], [50.033036, 14.319955], [50.033105, 14.319928], [50.033105, 14.319928], [50.03322, 14.320107], [50.033278, 14.320224], [50.033694, 14.32379], [50.033705, 14.323916], [50.033694, 14.324014], [50.033676, 14.324113], [50.033659, 14.324194], [50.033572, 14.3244], [50.033376, 14.324841], [50.033244, 14.325165], [50.033203, 14.325344], [50.033203, 14.325344], [50.033174, 14.325497], [50.033174, 14.325595], [50.033174, 14.325694], [50.033169, 14.325767], [50.033174, 14.325937], [50.033186, 14.326117], [50.033232, 14.326421], [50.033215, 14.326593], [50.03318, 14.326754], [50.033116, 14.32688], [50.033047, 14.326997], [50.032996, 14.327069], [50.032961, 14.32714], [50.032932, 14.327203], [50.032914, 14.327293], [50.032914, 14.327375], [50.032926, 14.3275], [50.032949, 14.327626], [50.033024, 14.327913], [50.033156, 14.328614], [50.033186, 14.328784], [50.033238, 14.329117], [50.033238, 14.329117], [50.03326, 14.329243], [50.033313, 14.329503], [50.033342, 14.329602], [50.033434, 14.329826], [50.03348, 14.330079], [50.033561, 14.330608], [50.033711, 14.331497], [50.033832, 14.332287], [50.033901, 14.332889]];

// Mockovaná data kol
const roundsData = {
    1: {
        id: 1,
        title: "Kolo 1: Větrná osma",
        subtitle: "1. kolo seriálu • KLUCI 2 KOLA / HOLKY 1 KOLO",
        status: "closed",
        statusText: "UZAVŘENO — VÝSLEDKY ODHALENY",
        date: "Víkend 18.–19. října 2026",
        distance: "2.38 KM (1 OKRUH)",
        elevation: "+31 M",
        terrain: "POLNÍ TRAIL / ZPEVNĚNÝ POVRCH",
        startInfo: "Slivenec (Lochkovská) • 50.0339° N, 14.3329° E",
        categoryRules: {
            boys: "KLUCI: 2 KOLA = 4.76 KM (+62 M)",
            girls: "HOLKY: 1 KOLO = 2.38 KM (+31 M)"
        },
        description: "Trasa 'Větrná osma' tvoří klasickou běžeckou osmičku v otevřeném terénu na pomezí Slivence a Lochkova. Čistý polní a zpevněný trail s mírným zvlněním, ideální pro svižné tempo a souboje v křížení osmičky.\n\nPravidla pro toto kolo:\n• KLUCI: 2 kola (celkem 4.76 km, převýšení +62 m)\n• HOLKY: 1 kolo (celkem 2.38 km, převýšení +31 m)\n\nZapisuje se celkový výsledný čas.",
        mapyUrl: "https://mapy.cz/turisticka?q=50.033913N%2C+14.332908E&x=14.3264&y=50.0337&z=15",
        mapName: "Větrná osma (Slivenec • 2.38 km okruh)",
        gpxFile: "gpx/kolo-1.gpx",
        gpxDownloadName: "crosscovidcup_kolo_1_vetrna_osma.gpx",
        mapImage: "maps/kolo-1.png",
        revealDeadline: "2026-10-19T23:59:59",
        trackPoints: kolo1TrackPoints,
        defaultResults: [
            { name: "Martin Černý", time: "18:42" },
            { name: "Petr Svoboda", time: "19:15" },
            { name: "Tomáš Dvořák", time: "20:50" },
            { name: "Jana Novotná", time: "11:20" },
            { name: "Eva Kučerová", time: "12:05" },
            { name: "Michal Horák", time: "22:30" },
            { name: "Jakub Král", time: "24:10" },
            { name: "David Marek", time: "26:40" }
        ]
    },
    2: {
        id: 2,
        title: "Kolo 2: Vidoule & Park Cibulka",
        subtitle: "2. kolo seriálu • AKTUÁLNÍ KOLO",
        status: "live",
        statusText: "LIVE — PROBÍHÁ ZÁPIS ČASŮ",
        date: "Víkend 25.–26. října 2026",
        distance: "7.2 KM",
        elevation: "+210 M",
        terrain: "LESOPARK / SCHODY / PĚŠINY",
        startInfo: "Neděle 10:00 (Čínský pavilon Cibulka) nebo kdykoliv sólo",
        description: "Rychlejší, ale zrádný okruh kolem stolové hory Vidoule. Kombinace táhlých výběhů a technických kliček mezi stromy v přírodním parku Košíře-Motol a lesoparku Cibulka. Ideální pro tempový běh.",
        mapyUrl: "https://mapy.cz/s/vidoule-cibulka",
        mapName: "Vidoule & Cibulka okruh (7.2 km)",
        gpxFile: "gpx/kolo-2.gpx",
        gpxDownloadName: "crosscovidcup_kolo_2.gpx",
        mapImage: "maps/kolo-2.png",
        revealDeadline: "2026-10-26T23:59:59",
        defaultResults: [
            { name: "Petr Svoboda", time: "32:10" },
            { name: "Jana Novotná", time: "34:45" },
            { name: "Martin Černý", time: "35:12" },
            { name: "Filip Beneš", time: "37:50" },
            { name: "Lucie Pokorná", time: "39:20" },
            { name: "Michal Horák", time: "41:05" }
        ]
    },
    3: {
        id: 3,
        title: "Kolo 3: Radotínské údolí & Lochkov",
        subtitle: "3. kolo seriálu • PŘÍPRAVA",
        status: "upcoming",
        statusText: "PŘIPRAVUJE SE",
        date: "Víkend 1.–2. listopadu 2026",
        distance: "9.6 KM",
        elevation: "+320 M",
        terrain: "KAMENITÁ ROKLE / PŘECHOD HŘEBENE",
        startInfo: "Neděle 10:00 (Radotín, lávka u řeky)",
        description: "Královská etapa seriálu v divokém Radotínském údolí podél potoka s technickým traverzovým seběhem zpět. Maximální prověrka vytrvalosti a práce v kopcích.",
        mapyUrl: "https://mapy.cz/s/radotinske-udoli",
        mapName: "Radotínská rokle (9.6 km)",
        gpxFile: "gpx/kolo-3.gpx",
        gpxDownloadName: "crosscovidcup_kolo_3.gpx",
        mapImage: "maps/kolo-3.png",
        revealDeadline: "2026-11-02T23:59:59",
        defaultResults: []
    }
};

// Simulace stavu času pro účely testování UI (null = reálný čas, 'hidden' = skryto, 'revealed' = odhaleno)
let simulationOverride = null;

// Načtení výsledků kola z localStorage
function getRoundResults(roundId) {
    const storageKey = `ccc_results_round_${roundId}`;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch (e) {
            console.error("Chyba při načítání z localStorage", e);
        }
    }
    return [...roundsData[roundId].defaultResults];
}

// Uložení výsledků kola do localStorage
function saveRoundResults(roundId, results) {
    const storageKey = `ccc_results_round_${roundId}`;
    localStorage.setItem(storageKey, JSON.stringify(results));
}

// Převod času "MM:SS" na sekundy pro přesné řazení
function timeToSeconds(timeStr) {
    if (!timeStr) return 999999;
    const parts = timeStr.trim().split(":");
    if (parts.length === 2) {
        return parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
    }
    return 999999;
}

// Kontrola, zda jsou výsledky kola již odhaleny (podle času nebo simulace)
function isRoundRevealed(round) {
    if (simulationOverride !== null) {
        return simulationOverride === 'revealed';
    }
    if (round.status === 'closed') return true;
    if (round.status === 'upcoming') return false;

    const now = new Date();
    const deadline = new Date(round.revealDeadline);
    return now >= deadline;
}

// ============================================================
// PŘEPÍNÁNÍ POHLEDŮ (ROUTER)
// ============================================================
let currentRoundId = 2;

function navigateTo(target, roundId) {
    // Zavření mobilního sidebaru, pokud je otevřen
    closeMobileSidebar();

    // Skrytí všech panelů
    document.querySelectorAll('.view-panel').forEach(panel => panel.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));

    if (target === 'round') {
        const rId = roundId || currentRoundId;
        currentRoundId = rId;
        renderRoundDetail(rId);
        document.getElementById('view-round').classList.add('active');

        const roundNav = document.querySelector(`.nav-round[data-round="${rId}"]`);
        if (roundNav) roundNav.classList.add('active');
        window.location.hash = `kolo-${rId}`;
    } else if (target === 'standings') {
        renderOverallStandings();
        document.getElementById('view-standings').classList.add('active');
        const standingsBtn = document.querySelector('[data-view="standings"]');
        if (standingsBtn) standingsBtn.classList.add('active');
        window.location.hash = 'celkove-vysledky';
    } else {
        // Home
        document.getElementById('view-home').classList.add('active');
        const homeBtn = document.querySelector('[data-view="home"]');
        if (homeBtn) homeBtn.classList.add('active');
        window.location.hash = 'uvod';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Zavření rozbaleného sidebaru na mobilu
function closeMobileSidebar() {
    const sidebarBody = document.getElementById('sidebarCollapsibleBody');
    const toggleArrow = document.getElementById('sidebarToggleArrow');
    const sidebarToggle = document.getElementById('sidebarMobileToggle');
    if (sidebarBody && sidebarBody.classList.contains('is-open')) {
        sidebarBody.classList.remove('is-open');
        if (toggleArrow) toggleArrow.textContent = '[ ROZBALIT ▼ ]';
        if (sidebarToggle) sidebarToggle.setAttribute('aria-expanded', 'false');
    }
}

// ============================================================
// VYKRESLENÍ DETAILU KOLA (SEPARÁTNÍ ROZBALOVACÍ KARTY)
// ============================================================
function renderRoundDetail(roundId) {
    const round = roundsData[roundId];
    const container = document.getElementById('roundDetailContainer');
    if (!round || !container) return;

    const revealed = isRoundRevealed(round);
    const results = getRoundResults(roundId);

    // Seřazení výsledků od nejrychlejšího
    const sortedResults = [...results].sort((a, b) => timeToSeconds(a.time) - timeToSeconds(b.time));

    let resultsContentHtml = "";
    if (!revealed) {
        resultsContentHtml = `
            <div class="results-hidden-box">
                <div class="lock-icon">🔒</div>
                <h4>VÝSLEDKY JSOU SKRYTÉ</h4>
                <p>Výsledky jsou do nedělní půlnoci skryté pro zachování napětí. Zobrazí se automaticky po nedělní půlnoci seřazené podle dosaženého času.</p>
                <div class="registered-runners-count">
                    AKTIVNÍ ZÁPISY: ${sortedResults.length} BĚŽCŮ JIŽ ZAPSALO SVŮJ ČAS
                </div>
            </div>
        `;
    } else if (sortedResults.length === 0) {
        resultsContentHtml = `
            <div class="results-hidden-box" style="background:#f1f5f9;">
                <h4>ZATÍM ŽÁDNÉ ZÁPISY</h4>
                <p>V tomto kole zatím nebyl zaznamenán žádný čas.</p>
            </div>
        `;
    } else {
        const total = sortedResults.length;
        const rowsHtml = sortedResults.map((r, idx) => {
            const rank = idx + 1;
            const beaten = total - rank;
            const points = 1 + beaten;
            let badgeClass = "rank-other";
            if (rank === 1) badgeClass = "rank-1";
            else if (rank === 2) badgeClass = "rank-2";
            else if (rank === 3) badgeClass = "rank-3";

            return `
                <tr>
                    <td class="th-rank"><span class="rank-badge ${badgeClass}">${rank}.</span></td>
                    <td><strong>${escapeHtml(r.name)}</strong></td>
                    <td class="td-time">${escapeHtml(r.time)}</td>
                    <td class="td-points">+${points} b</td>
                </tr>
            `;
        }).join("");

        resultsContentHtml = `
            <div class="table-container">
                <table class="neo-table">
                    <thead>
                        <tr>
                            <th class="th-rank">POŘADÍ</th>
                            <th>BĚŽEC / BĚŽKYNĚ</th>
                            <th class="th-num">ČAS (MM:SS)</th>
                            <th class="th-num">BODY DO POHÁRU</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${rowsHtml}
                    </tbody>
                </table>
            </div>
        `;
    }

    container.innerHTML = `
        <div class="round-main-wrapper">
            <!-- Horní štítek kola -->
            <div class="round-top-card">
                <div class="round-top-title-group">
                    <span class="section-tag">KOLO ${round.id}</span>
                    <h2>${escapeHtml(round.title)}</h2>
                </div>
                <div class="round-status-badge ${round.status}">
                    ${round.status === 'live' ? '<span class="dot"></span>' : ''}
                    ${round.statusText}
                </div>
            </div>

            <!-- Karta 1: Propozice a parametry trati (Rozbalovací) -->
            <section class="neo-card neo-collapsible">
                <div class="card-header collapsible-toggle" role="button" tabindex="0">
                    <div class="card-header-left">
                        <span class="section-tag">PARAMETRY</span>
                        <h2>PROPOZICE A POPIS TRATI</h2>
                    </div>
                    <span class="accordion-badge">[ − ]</span>
                </div>
                <div class="card-body collapsible-content">
                    <div class="round-params-grid">
                        <div class="param-box">
                            <span class="param-label">VZDÁLENOST</span>
                            <div class="param-value">${round.distance}</div>
                        </div>
                        <div class="param-box">
                            <span class="param-label">PŘEVÝŠENÍ</span>
                            <div class="param-value">${round.elevation}</div>
                        </div>
                        <div class="param-box">
                            <span class="param-label">TERÉN</span>
                            <div class="param-value" style="font-size:1.1rem;">${round.terrain}</div>
                        </div>
                        <div class="param-box">
                            <span class="param-label">START</span>
                            <div class="param-value" style="font-size:1rem;">NEDĚLE 10:00</div>
                        </div>
                    </div>

                    ${round.categoryRules ? `
                    <div class="category-rules-box">
                        <div class="cat-rules-title">⚔️ KATEGORIE A POČET KOL PRO TOTO KOLO:</div>
                        <div class="cat-rules-grid">
                            <div class="cat-badge-item boys">
                                <span class="cat-badge-label">🏃 KLUCI (2 KOLA)</span>
                                <span class="cat-badge-detail">4.76 KM  (+62 M PŘEVÝŠENÍ)</span>
                            </div>
                            <div class="cat-badge-item girls">
                                <span class="cat-badge-label">🏃‍♀️ HOLKY (1 KOLO)</span>
                                <span class="cat-badge-detail">2.38 KM  (+31 M PŘEVÝŠENÍ)</span>
                            </div>
                        </div>
                    </div>
                    ` : ''}

                    <p class="round-desc-text" style="white-space: pre-line;">${escapeHtml(round.description)}</p>
                    <p class="round-start-notice">📍 Místo startu: ${escapeHtml(round.startInfo)}</p>
                </div>
            </section>

            <!-- Karta 2: Mapa trati & GPX (Rozbalovací) -->
            <section class="neo-card neo-collapsible">
                <div class="card-header collapsible-toggle" role="button" tabindex="0">
                    <div class="card-header-left">
                        <span class="section-tag">NAVIGACE</span>
                        <h2>MAPA TRATI & GPX SOUBOR</h2>
                    </div>
                    <span class="accordion-badge">[ − ]</span>
                </div>
                <div class="card-body collapsible-content">
                    <div class="map-actions-row">
                        <a href="${round.gpxFile}" download="${round.gpxDownloadName}" class="btn-gpx">
                            💾 STÁHNOUT GPX SOUBOR TRATI
                        </a>
                        <a href="${round.mapyUrl}" target="_blank" rel="noopener noreferrer" class="btn-mapy-link">
                            ↗ OTEVŘÍT TRASU NA MAPY.CZ
                        </a>
                    </div>

                    <!-- Interaktivní mapa (Leaflet) s reálnou trasou -->
                    ${round.trackPoints ? `
                    <div class="map-interactive-wrapper">
                        <div class="map-sub-header">🗺️ INTERAKTIVNÍ MAPA TRASY:</div>
                        <div id="roundInteractiveMap" class="round-leaflet-map"></div>
                    </div>
                    ` : ''}

                    <!-- Výřez mapy s vyznačenou trasou -->
                    <div class="map-image-wrapper" style="margin-top: 14px;">
                        <img src="${round.mapImage}" alt="Mapa trati ${escapeHtml(round.title)}" class="map-preview-img">
                        <div class="map-caption">
                            <span>📍 ${escapeHtml(round.mapName)}</span>
                            <span class="map-status-pill">VÝŘEZ Z MAPY</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Karta 3: Zápis času (Rozbalovací) -->
            <section class="neo-card neo-collapsible">
                <div class="card-header collapsible-toggle" role="button" tabindex="0">
                    <div class="card-header-left">
                        <span class="section-tag">ZÁPIS</span>
                        <h2>⏱️ ZÁPIS ČASU DO KOLA ${round.id}</h2>
                    </div>
                    <span class="accordion-badge">[ − ]</span>
                </div>
                <div class="card-body collapsible-content">
                    <p style="font-family:var(--font-mono); font-size:0.85rem; font-weight:700; margin-bottom:14px; color:var(--text-main);">
                        FORMULÁŘ V DETAILU TRATI: Zadejte své jméno a dosažený čas z hodinek nebo mobilu.
                    </p>
                    <form id="timeEntryForm" onsubmit="handleTimeSubmit(event, ${round.id})">
                        <div class="neo-form-row">
                            <div class="form-field">
                                <label for="runnerName">JMÉNO A PŘÍJMENÍ BĚŽCE:</label>
                                <input type="text" id="runnerName" placeholder="např. Jan Novák" required>
                            </div>
                            <div class="form-field">
                                <label for="runnerTime">DOSAŽENÝ ČAS (MM:SS):</label>
                                <input type="text" id="runnerTime" placeholder="např. 38:45" pattern="^[0-9]{1,3}:[0-5][0-9]$" title="Zadejte čas ve formátu MM:SS (např. 35:20)" required>
                            </div>
                            <button type="submit" class="btn-submit-time">
                                ODESLAT ČAS ➔
                            </button>
                        </div>
                    </form>
                    <div id="formFeedback" class="form-feedback"></div>
                </div>
            </section>

            <!-- Karta 4: Výsledky kola (Rozbalovací) -->
            <section class="neo-card neo-collapsible">
                <div class="card-header collapsible-toggle" role="button" tabindex="0">
                    <div class="card-header-left">
                        <span class="section-tag">VÝSLEDKY</span>
                        <h2>🏆 VÝSLEDKY KOLA ${round.id}</h2>
                    </div>
                    <span class="accordion-badge">[ − ]</span>
                </div>
                <div class="card-body collapsible-content">
                    <div class="results-header-actions">
                        <button class="btn-simulate" onclick="toggleTimeSimulation(${round.id})">
                            ⏱️ TEST: ${simulationOverride === 'revealed' ? 'Přepnout na SKRYTO (Před půlnocí)' : 'Přepnout na ODHALENO (Po půlnoci)'}
                        </button>
                    </div>

                    ${resultsContentHtml}
                </div>
            </section>
        </div>
    `;

    // Inicializace interaktivní mapy pro dané kolo
    if (round.trackPoints && round.trackPoints.length) {
        setTimeout(() => {
            initLeafletMap(round);
        }, 80);
    }
}

// Inicializace interaktivní Leaflet mapy
let currentLeafletMap = null;
function initLeafletMap(round) {
    const mapEl = document.getElementById('roundInteractiveMap');
    if (!mapEl || typeof L === 'undefined' || !round.trackPoints || !round.trackPoints.length) return;

    if (currentLeafletMap) {
        currentLeafletMap.remove();
        currentLeafletMap = null;
    }

    try {
        const map = L.map('roundInteractiveMap', {
            scrollWheelZoom: false,
            zoomControl: true
        });
        currentLeafletMap = map;

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 18
        }).addTo(map);

        const polyline = L.polyline(round.trackPoints, {
            color: '#d32020',
            weight: 5,
            opacity: 0.95,
            lineJoin: 'round'
        }).addTo(map);

        const startPt = round.trackPoints[0];
        const startIcon = L.divIcon({
            className: 'leaflet-custom-marker',
            html: '<div class="start-pin-badge">🚩 START / CÍL</div>',
            iconSize: [110, 30],
            iconAnchor: [55, 15]
        });
        L.marker(startPt, { icon: startIcon }).addTo(map);

        map.fitBounds(polyline.getBounds(), { padding: [35, 35] });

        setTimeout(() => { map.invalidateSize(); }, 250);
    } catch (e) {
        console.error("Leaflet init error:", e);
    }
}

// Přepínání simulace stavu před / po nedělní půlnoci
function toggleTimeSimulation(roundId) {
    if (simulationOverride === 'revealed') {
        simulationOverride = 'hidden';
    } else {
        simulationOverride = 'revealed';
    }
    renderRoundDetail(roundId);
}

// Odeslání nového času
function handleTimeSubmit(event, roundId) {
    event.preventDefault();
    const nameInput = document.getElementById('runnerName');
    const timeInput = document.getElementById('runnerTime');
    const feedback = document.getElementById('formFeedback');

    const name = nameInput.value.trim();
    const time = timeInput.value.trim();

    if (!name || !time) return;

    const currentResults = getRoundResults(roundId);
    currentResults.push({ name, time });
    saveRoundResults(roundId, currentResults);

    feedback.textContent = `✓ Výborně, ${name}! Tvůj čas ${time} byl úspěšně zapsán do výsledků Kola ${roundId}.`;
    feedback.className = "form-feedback success";

    nameInput.value = "";
    timeInput.value = "";

    setTimeout(() => {
        renderRoundDetail(roundId);
    }, 1200);
}

// Generování a stažení dummy GPX souboru
function downloadGpx(roundId) {
    const round = roundsData[roundId];
    const gpxData = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Cross Covid Cup 2026 - Praha 5" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>${round.title}</name>
    <desc>Trať běžeckého seriálu Cross Covid Cup v Praze 5 (${round.distance})</desc>
  </metadata>
  <trk>
    <name>${round.title}</name>
    <trkseg>
      <trkpt lat="50.0450" lon="14.3980"><ele>210</ele></trkpt>
      <trkpt lat="50.0465" lon="14.3950"><ele>240</ele></trkpt>
      <trkpt lat="50.0490" lon="14.3910"><ele>280</ele></trkpt>
      <trkpt lat="50.0450" lon="14.3980"><ele>210</ele></trkpt>
    </trkseg>
  </trk>
</gpx>`;

    const blob = new Blob([gpxData], { type: 'application/gpx+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `crosscovidcup_kolo_${roundId}.gpx`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ============================================================
// CELKOVÉ VÝSLEDKY SERIÁLU (AGREGACE)
// ============================================================
function renderOverallStandings() {
    const tbody = document.getElementById('overallStandingsBody');
    if (!tbody) return;

    // Kolo 1
    const r1 = getRoundResults(1).sort((a, b) => timeToSeconds(a.time) - timeToSeconds(b.time));
    const r1Total = r1.length;
    const r1Scores = {};
    r1.forEach((r, idx) => {
        r1Scores[r.name] = 1 + (r1Total - (idx + 1));
    });

    // Kolo 2
    const r2 = getRoundResults(2).sort((a, b) => timeToSeconds(a.time) - timeToSeconds(b.time));
    const r2Total = r2.length;
    const r2Scores = {};
    r2.forEach((r, idx) => {
        r2Scores[r.name] = 1 + (r2Total - (idx + 1));
    });

    // Agregace
    const runnersMap = {};
    const allNames = new Set([...Object.keys(r1Scores), ...Object.keys(r2Scores)]);

    allNames.forEach(name => {
        const p1 = r1Scores[name] || 0;
        const p2 = r2Scores[name] || 0;
        runnersMap[name] = {
            name,
            kolo1: p1,
            kolo2: p2,
            total: p1 + p2
        };
    });

    const standingsArray = Object.values(runnersMap).sort((a, b) => b.total - a.total);

    tbody.innerHTML = standingsArray.map((runner, index) => {
        const rank = index + 1;
        let badgeClass = "rank-other";
        if (rank === 1) badgeClass = "rank-1";
        else if (rank === 2) badgeClass = "rank-2";
        else if (rank === 3) badgeClass = "rank-3";

        return `
            <tr>
                <td class="th-rank"><span class="rank-badge ${badgeClass}">${rank}.</span></td>
                <td><strong>${escapeHtml(runner.name)}</strong></td>
                <td class="th-num">${runner.kolo1 > 0 ? runner.kolo1 + ' b' : '—'}</td>
                <td class="th-num">${runner.kolo2 > 0 ? runner.kolo2 + ' b' : '—'}</td>
                <td class="td-total-points">${runner.total} b</td>
            </tr>
        `;
    }).join("");
}

// Pomocná ochrana proti XSS
function escapeHtml(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// ============================================================
// KALKULAČKA BODŮ
// ============================================================
const calcRunners = document.getElementById('calcRunners');
const calcPos = document.getElementById('calcPos');
const scoreValue = document.getElementById('scoreValue');
const scoreExplanation = document.getElementById('scoreExplanation');

function updatePoints() {
    if (!calcRunners || !calcPos || !scoreValue || !scoreExplanation) return;

    const total = parseInt(calcRunners.value, 10);
    const pos = parseInt(calcPos.value, 10);

    if (isNaN(total) || isNaN(pos) || total < 1 || pos < 1) {
        scoreValue.textContent = "0";
        scoreExplanation.textContent = "(Zadej platná čísla)";
        return;
    }

    if (pos > total) {
        scoreValue.textContent = "1";
        scoreExplanation.textContent = `(Pozice ${pos} je větší než počet běžců ${total} — min. 1 bod za účast)`;
        return;
    }

    const beaten = total - pos;
    const points = 1 + beaten;

    scoreValue.textContent = points;

    let inflected = "předběhnutých";
    if (beaten === 1) inflected = "předběhnutý";
    else if (beaten >= 2 && beaten <= 4) inflected = "předběhnutí";

    scoreExplanation.textContent = `(1 bod účast + ${beaten} ${inflected})`;
}

if (calcRunners && calcPos) {
    calcRunners.addEventListener('input', updatePoints);
    calcPos.addEventListener('input', updatePoints);
    updatePoints();
}

// ============================================================
// LOGIKA ROZBALOVÁNÍ KARET (ACCORDION)
// ============================================================
document.addEventListener('click', (e) => {
    // 1. Obsluha kliknutí na hlavičku rozbalovací karty
    const toggle = e.target.closest('.collapsible-toggle');
    if (toggle) {
        // Ignorovat, pokud se kliklo na interaktivní prvek (tlačítko, odkaz)
        if (e.target.closest('button, a, input')) return;

        const card = toggle.closest('.neo-collapsible');
        if (card) {
            const isCollapsed = card.classList.toggle('is-collapsed');
            const badge = toggle.querySelector('.accordion-badge');
            if (badge) {
                badge.textContent = isCollapsed ? '[ + ]' : '[ − ]';
            }
        }
        return;
    }

    // 2. Obsluha přepínače mobilního sidebaru
    const mobileSidebarBtn = e.target.closest('#sidebarMobileToggle');
    if (mobileSidebarBtn) {
        const sidebarBody = document.getElementById('sidebarCollapsibleBody');
        const toggleArrow = document.getElementById('sidebarToggleArrow');
        if (sidebarBody) {
            const isOpen = sidebarBody.classList.toggle('is-open');
            mobileSidebarBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            if (toggleArrow) {
                toggleArrow.textContent = isOpen ? '[ SBALIT ▲ ]' : '[ ROZBALIT ▼ ]';
            }
        }
        return;
    }
});

// Podpora pro klávesnici (Enter / Space na rozbalovacích hlavičkách)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        const toggle = document.activeElement ? document.activeElement.closest('.collapsible-toggle') : null;
        if (toggle && !e.target.closest('button, a, input')) {
            e.preventDefault();
            const card = toggle.closest('.neo-collapsible');
            if (card) {
                const isCollapsed = card.classList.toggle('is-collapsed');
                const badge = toggle.querySelector('.accordion-badge');
                if (badge) {
                    badge.textContent = isCollapsed ? '[ + ]' : '[ − ]';
                }
            }
        }
    }
});

// ============================================================
// INICIALIZACE A OBSLUHA HASH HISTORIE
// ============================================================
function handleHashChange() {
    const hash = window.location.hash;
    if (hash.startsWith('#kolo-')) {
        const id = parseInt(hash.replace('#kolo-', ''), 10);
        if (roundsData[id]) {
            navigateTo('round', id);
            return;
        }
    } else if (hash === '#celkove-vysledky') {
        navigateTo('standings');
        return;
    }
    navigateTo('home');
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-view]').forEach(item => {
        item.addEventListener('click', (e) => {
            const view = item.getAttribute('data-view');
            const roundId = item.getAttribute('data-round');
            navigateTo(view, roundId ? parseInt(roundId, 10) : null);
        });
    });

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
});
