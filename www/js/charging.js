
/* charging infrastructure chart */

const chargingData = [
    {
        market: "China",
        slow: 2480000,
        fast: 1400000,
        ultra: 800000
    },
    {
        market: "Europe",
        slow: 990000,
        fast: 250000,
        ultra: 50000
    },
    {
        market: "USA",
        slow: 180000,
        fast: 40000,
        ultra: 20000
    }
];


function createChargingChart() {
    const image = document.querySelector(
        '#infrastructure img[src="images/5.png"]'
    );

    if (!image || typeof d3 === "undefined") return;

    const figure = image.closest("figure");
    const panel = figure.closest(".scrolly-visual");

    const width = 850;
    const height = 510;

    const margin = {
        top: 75,
        right: 165,
        bottom: 70,
        left: 90
    };

    const colors = {
        ultra: "#365F5B",
        fast: "#72A19B",
        slow: "#C5D8D4"
    };

    const keys = ["ultra", "fast", "slow"];

    const svg = d3.select(figure)
        .insert("svg", "img")
        .attr("class", "charging-svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("role", "img")
        .attr("aria-label", "Public charging infrastructure by charger type in 2025");

    const x = d3.scaleBand()
        .domain(chargingData.map(d => d.market))
        .range([margin.left, width - margin.right])
        .padding(0.16);

    const y = d3.scaleLinear()
        .domain([0, 5000000])
        .range([height - margin.bottom, margin.top]);

    svg.append("text")
        .attr("x", margin.left)
        .attr("y", 30)
        .attr("font-size", 20)
        .attr("font-weight", 600)
        .attr("fill", "#222222")
        .text("Public Charging Infrastructure by Charger Type in 2025");

    svg.append("g")
        .attr("transform", `translate(0,${height - margin.bottom})`)
        .call(d3.axisBottom(x).tickSizeOuter(0));

    svg.append("g")
        .attr("transform", `translate(${margin.left},0)`)
        .call(
            d3.axisLeft(y)
                .ticks(5)
                .tickFormat(d3.format(","))
        );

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
        .attr("x", 20)
        .attr("y", height / 2)
        .attr("transform", `rotate(-90,20,${height / 2})`)
        .attr("text-anchor", "middle")
        .attr("font-size", 14)
        .text("Public charging points");

    svg.append("text")
        .attr("x", (margin.left + width - margin.right) / 2)
        .attr("y", height - 18)
        .attr("text-anchor", "middle")
        .attr("font-size", 14)
        .text("Market");

    const stackedData = d3.stack()
        .keys(keys)(chargingData);

    const layers = svg.selectAll(".charging-layer")
        .data(stackedData)
        .join("g")
        .attr("class", "charging-layer")
        .attr("fill", d => colors[d.key]);

    const bars = layers.selectAll("rect")
        .data(d => d.map(segment => ({
            segment,
            type: d.key,
            index: keys.indexOf(d.key)
        })))
        .join("rect")
        .attr("x", d => x(d.segment.data.market))
        .attr("width", x.bandwidth())
        .attr("y", d => y(d.segment[0]))
        .attr("height", 0);

    bars.append("title")
        .text(d => {
            const value = d.segment.data[d.type];
            return `${d.segment.data.market} — ${d.type}: ${d3.format(",")(value)}`;
        });

    const totals = svg.selectAll(".charging-total")
        .data(chargingData)
        .join("text")
        .attr("class", "charging-total")
        .attr("x", d => x(d.market) + x.bandwidth() / 2)
        .attr("y", d => y(d.slow + d.fast + d.ultra) - 10)
        .attr("text-anchor", "middle")
        .attr("font-size", 13)
        .attr("font-weight", 600)
        .attr("opacity", 0)
        .text(d => d3.format(",")(d.slow + d.fast + d.ultra));

    const legendData = [
        { label: "Publicly available slow", type: "slow" },
        { label: "Publicly available fast", type: "fast" },
        { label: "Publicly available ultra-fast", type: "ultra" }
    ];

    const legend = svg.append("g")
        .attr("transform", "translate(695,85)");

    legend.append("text")
        .attr("font-size", 13)
        .attr("font-weight", 600)
        .text("Charger type");

    const legendRows = legend.selectAll(".legend-row")
        .data(legendData)
        .join("g")
        .attr("class", "legend-row")
        .attr("transform", (d, i) => `translate(0,${20 + i * 23})`);

    legendRows.append("rect")
        .attr("width", 12)
        .attr("height", 12)
        .attr("fill", d => colors[d.type]);

    legendRows.append("text")
        .attr("x", 18)
        .attr("y", 11)
        .attr("font-size", 12)
        .text(d => d.label);

    image.style.display = "none";

    let played = false;

    function animateBars() {
        if (played) return;
        played = true;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reducedMotion) {
            bars
                .attr("y", d => y(d.segment[1]))
                .attr("height", d => y(d.segment[0]) - y(d.segment[1]));

            totals.attr("opacity", 1);
            return;
        }

        bars.transition()
            .delay(d => d.index * 450)
            .duration(750)
            .ease(d3.easeCubicOut)
            .attr("y", d => y(d.segment[1]))
            .attr("height", d => y(d.segment[0]) - y(d.segment[1]));

        totals.transition()
            .delay(1650)
            .duration(350)
            .attr("opacity", 1);
    }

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

    window.addEventListener("scroll", checkVisibility, { passive: true });
    window.addEventListener("resize", checkVisibility);

    checkVisibility();
}

createChargingChart();
