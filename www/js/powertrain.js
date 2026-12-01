
/* powertrain chart */

const powertrainData = [
    { year: 2015, BEV: 0.33, PHEV: 0.19 },
    { year: 2016, BEV: 0.47, PHEV: 0.31 },
    { year: 2017, BEV: 0.76, PHEV: 0.44 },
    { year: 2018, BEV: 1.40, PHEV: 0.65 },
    { year: 2019, BEV: 1.50, PHEV: 0.58 },
    { year: 2020, BEV: 2.00, PHEV: 0.98 },
    { year: 2021, BEV: 4.70, PHEV: 1.90 },
    { year: 2022, BEV: 7.30, PHEV: 2.90 },
    { year: 2023, BEV: 9.50, PHEV: 4.20 },
    { year: 2024, BEV: 11.0, PHEV: 6.50 },
    { year: 2025, BEV: 14.0, PHEV: 7.20 }
];

function createPowertrainChart() {
    const image = document.querySelector(
        '#growth img[src="images/8.png"]'
    );

    if (!image || typeof d3 === "undefined") return;

    const figure = image.closest("figure");
    const panel = figure.closest(".scrolly-visual");

    const width = 850;
    const height = 500;

    const margin = {
        top: 65,
        right: 35,
        bottom: 65,
        left: 80
    };

    const colors = {
        BEV: "#0F766E",
        PHEV: "#F59E0B"
    };

    const svg = d3.select(figure)
        .insert("svg", "img")
        .attr("class", "powertrain-svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("role", "img")
        .attr(
            "aria-label",
            "Global electric car sales by powertrain, 2015–2025"
        );

    const x = d3.scaleBand()
        .domain(powertrainData.map(d => d.year))
        .range([margin.left, width - margin.right])
        .padding(0.22);

    const xType = d3.scaleBand()
        .domain(["BEV", "PHEV"])
        .range([0, x.bandwidth()])
        .padding(0.08);

    const y = d3.scaleLinear()
        .domain([0, 15])
        .range([height - margin.bottom, margin.top]);

    svg.append("g")
        .attr("transform", `translate(0,${height - margin.bottom})`)
        .call(d3.axisBottom(x).tickSizeOuter(0))
        .call(g => g.select(".domain").remove());

    svg.append("g")
        .attr("transform", `translate(${margin.left},0)`)
        .call(d3.axisLeft(y).ticks(5))
        .call(g => g.select(".domain").remove());

    svg.append("g")
        .attr("transform", `translate(${margin.left},0)`)
        .call(
            d3.axisLeft(y)
                .ticks(5)
                .tickSize(-(width - margin.left - margin.right))
                .tickFormat("")
        )
        .call(g => g.select(".domain").remove())
        .selectAll("line")
        .attr("stroke", "#e5e7eb");

    svg.append("text")
        .attr("x", margin.left)
        .attr("y", 28)
        .attr("font-size", 20)
        .attr("font-weight", 600)
        .attr("fill", "#222222")
        .text("Global electric car sales by powertrain");

    svg.append("text")
        .attr("x", 20)
        .attr("y", height / 2)
        .attr("transform", `rotate(-90,20,${height / 2})`)
        .attr("text-anchor", "middle")
        .attr("font-size", 13)
        .attr("fill", "#555555")
        .text("EV sales (millions)");

    svg.append("text")
        .attr("x", width / 2)
        .attr("y", height - 15)
        .attr("text-anchor", "middle")
        .attr("font-size", 13)
        .attr("fill", "#555555")
        .text("Year");

    const legend = svg.append("g")
        .attr("transform", `translate(${width - 180},40)`);

    const legendData = [
        { type: "BEV", color: colors.BEV },
        { type: "PHEV", color: colors.PHEV }
    ];

    const legendRows = legend.selectAll("g")
        .data(legendData)
        .join("g")
        .attr("transform", (d, i) => `translate(${i * 85},0)`);

    legendRows.append("rect")
        .attr("width", 13)
        .attr("height", 13)
        .attr("fill", d => d.color);

    legendRows.append("text")
        .attr("x", 19)
        .attr("y", 11)
        .attr("font-size", 13)
        .text(d => d.type);

    const barData = powertrainData.flatMap(d => [
        { year: d.year, type: "BEV", value: d.BEV },
        { year: d.year, type: "PHEV", value: d.PHEV }
    ]);

    const bars = svg.selectAll(".powertrain-bar")
        .data(barData)
        .join("rect")
        .attr("class", "powertrain-bar")
        .attr("x", d => x(d.year) + xType(d.type))
        .attr("y", y(0))
        .attr("width", xType.bandwidth())
        .attr("height", 0)
        .attr("fill", d => colors[d.type]);

    bars.append("title")
        .text(d => `${d.year} ${d.type}: ${d.value.toFixed(2)}M`);

    let played = false;

    function animateBars() {
        if (played) return;
        played = true;

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reduceMotion) {
            bars
                .attr("y", d => y(d.value))
                .attr("height", d => y(0) - y(d.value));

            return;
        }

        bars.transition()
            .duration(850)
            .delay(d => (d.year - 2015) * 150)
            .ease(d3.easeCubicOut)
            .attr("y", d => y(d.value))
            .attr("height", d => y(0) - y(d.value));
    }

    image.style.display = "none";

    function checkVisibility() {
        if (played) return;

        if (panel && !panel.classList.contains("active")) {
            return;
        }

        const rect = (panel || figure).getBoundingClientRect();

        if (
            rect.top < window.innerHeight * 0.85 &&
            rect.bottom > window.innerHeight * 0.15
        ) {
            animateBars();
        }
    }

    if (panel) {
        const observer = new MutationObserver(checkVisibility);

        observer.observe(panel, {
            attributes: true,
            attributeFilter: ["class"]
        });
    }

    window.addEventListener(
        "scroll",
        checkVisibility,
        { passive: true }
    );

    window.addEventListener("resize", checkVisibility);

    checkVisibility();
}

createPowertrainChart();
