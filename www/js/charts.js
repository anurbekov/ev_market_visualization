const evLineData = [
    { year: 2010, sales: 0.0074, share: 0.012 },
    { year: 2011, sales: 0.049, share: 0.072 },
    { year: 2012, sales: 0.12, share: 0.17 },
    { year: 2013, sales: 0.21, share: 0.29 },
    { year: 2014, sales: 0.33, share: 0.44 },
    { year: 2015, sales: 0.53, share: 0.68 },
    { year: 2016, sales: 0.78, share: 0.95 },
    { year: 2017, sales: 1.2, share: 1.4 },
    { year: 2018, sales: 2.0, share: 2.5 },
    { year: 2019, sales: 2.1, share: 2.7 },
    { year: 2020, sales: 3.0, share: 4.4 },
    { year: 2021, sales: 6.6, share: 9.3 },
    { year: 2022, sales: 10.0, share: 15.0 },
    { year: 2023, sales: 14.0, share: 18.0 },
    { year: 2024, sales: 17.0, share: 21.0 },
    { year: 2025, sales: 21.0, share: 25.0 }
];

const evCharts = [
    {
        image: "images/1.png",
        field: "sales",
        max: 25,
        title: "Annual global electric car sales, 2010–2025",
        yLabel: "EV sales (millions)",
        suffix: "M"
    },
    {
        image: "images/10.png",
        field: "share",
        max: 30,
        title: "Global EV sales share, 2010–2025",
        yLabel: "EV share of new car sales (%)",
        suffix: "%"
    }
];

const svgNS = "http://www.w3.org/2000/svg";

function createEvLineChart(settings) {
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 760 435");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", settings.title);
    svg.classList.add("ev-line-chart");

    const left = 74;
    const top = 62;
    const width = 650;
    const height = 300;

    const x = (year) => left + ((year - 2010) / 15) * width;
    const y = (value) => top + height - (value / settings.max) * height;

    const add = (tag, attributes, label) => {
        const el = document.createElementNS(svgNS, tag);
        Object.entries(attributes).forEach(([key, value]) => {
            el.setAttribute(key, String(value));
        });
        if (label !== undefined) el.textContent = label;
        svg.appendChild(el);
        return el;
    };

    add("text", {
        x: left, y: 25, fill: "#222222",
        "font-size": 18, "font-weight": 600
    }, settings.title);

    add("text", {
        x: left, y: 48, fill: "#666666",
        "font-size": 12
    }, settings.yLabel);

    for (let value = 0; value <= settings.max; value += 5) {
        const yy = y(value);
        add("line", {
            x1: left, x2: left + width, y1: yy, y2: yy,
            stroke: "#e5e7eb", "stroke-width": 1
        });
        add("text", {
            x: left - 13, y: yy + 4,
            "text-anchor": "end", fill: "#6b7280",
            "font-size": 12
        }, `${value}${settings.suffix}`);
    }

    for (let year = 2010; year <= 2025; year += 3) {
        add("text", {
            x: x(year), y: top + height + 28,
            "text-anchor": "middle", fill: "#6b7280",
            "font-size": 12
        }, year);
    }

    const path = evLineData.map((d, i) => {
        const command = i === 0 ? "M" : "L";
        return `${command}${x(d.year).toFixed(2)},${y(d[settings.field]).toFixed(2)}`;
    }).join(" ");

    const line = add("path", {
        d: path, fill: "none", stroke: "#0F766E",
        "stroke-width": 4, "stroke-linecap": "round",
        "stroke-linejoin": "round", pathLength: 1
    });
    line.classList.add("ev-line-path");

    const last = evLineData[evLineData.length - 1];
    const endDot = add("circle", {
        cx: x(last.year), cy: y(last[settings.field]),
        r: 6, fill: "#0F766E", stroke: "white",
        "stroke-width": 2
    });
    endDot.classList.add("ev-line-endpoint");

    const endLabel = add("text", {
        x: x(last.year) - 8,
        y: y(last[settings.field]) - 17,
        "text-anchor": "end", fill: "#0F766E",
        "font-size": 17, "font-weight": 700
    }, settings.field === "sales" ? "21M" : "25%");
    endLabel.classList.add("ev-line-endpoint");

    return svg;
}

const evReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animateEvFigure(figure) {
    if (figure.dataset.evAnimated === "yes") return;
    figure.dataset.evAnimated = "yes";
    figure.classList.add("ev-line-playing");
}

const evPendingFigures = [];

evCharts.forEach((settings) => {
    const img = Array.from(document.querySelectorAll("#growth figure img"))
        .find((candidate) => candidate.getAttribute("src") === settings.image);

    if (!img) return;

    const figure = img.closest("figure");
    const svg = createEvLineChart(settings);

    figure.insertBefore(svg, img);
    img.hidden = true;

    if (evReduceMotion) {
        animateEvFigure(figure);
        return;
    }

    const panel = figure.closest(".scrolly-visual");
    evPendingFigures.push({ figure, panel });
});

function startVisibleEvAnimations() {
    evPendingFigures.forEach(({ figure, panel }) => {
        if (figure.dataset.evAnimated === "yes") return;
        if (panel && !panel.classList.contains("active")) return;

        const target = panel || figure;
        const rect = target.getBoundingClientRect();
        const visibleHeight = Math.min(rect.bottom, window.innerHeight)
            - Math.max(rect.top, 0);

        if (visibleHeight >= Math.min(rect.height * 0.2, 100)) {
            animateEvFigure(figure);
        }
    });
}

const evVisualObserver = new MutationObserver(startVisibleEvAnimations);

if (evPendingFigures.length > 0) {
    evPendingFigures.forEach(({ panel }) => {
        if (panel) {
            evVisualObserver.observe(panel, {
                attributes: true,
                attributeFilter: ["class"]
            });
        }
    });

    window.addEventListener("scroll", startVisibleEvAnimations, { passive: true });
    window.addEventListener("resize", startVisibleEvAnimations);
    requestAnimationFrame(startVisibleEvAnimations);
}
