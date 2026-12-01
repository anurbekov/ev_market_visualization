
/* top countries chart */

const topCountriesData = [
    { country: "Norway", share: 97, region: "Europe" },
    { country: "Denmark", share: 71, region: "Europe" },
    { country: "Nepal", share: 68, region: "Asia" },
    { country: "Iceland", share: 62, region: "Europe" },
    { country: "Sweden", share: 61, region: "Europe" },
    { country: "Netherlands", share: 58, region: "Europe" },
    { country: "Finland", share: 57, region: "Europe" },
    { country: "China", share: 53, region: "China" },
    { country: "Belgium", share: 44, region: "Europe" },
    { country: "Singapore", share: 40, region: "Asia" }
];

function createTopCountriesChart() {
    const image = document.querySelector(
        '#markets img[src="images/4.png"]'
    );

    if (!image || typeof d3 === "undefined") return;

    const figure = image.closest("figure");
    const panel = figure.closest(".scrolly-visual");

    const width = 850;
    const height = 520;

    const margin = {
        top: 75,
        right: 120,
        bottom: 70,
        left: 135
    };

    const colors = {
        Europe: "#1F77B4",
        China: "#D62728",
        Asia: "#2CA02C"
    };

    const svg = d3.select(figure)
        .insert("svg", "img")
        .attr("class", "topcountries-svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("role", "img")
        .attr(
            "aria-label",
            "Electric vehicles as a share of new car sales in 2025"
        );

    svg.append("text")
        .attr("x", margin.left)
        .attr("y", 30)
        .attr("font-size", 20)
        .attr("font-weight", 600)
        .attr("fill", "#222222")
        .text("Electric vehicles as a share of new car sales in 2025");

    const x = d3.scaleLinear()
        .domain([0, 100])
        .range([margin.left, width - margin.right]);

    const y = d3.scaleBand()
        .domain(topCountriesData.map(d => d.country))
        .range([margin.top, height - margin.bottom])
        .padding(0.18);

    svg.append("g")
        .attr("transform", `translate(0,${height - margin.bottom})`)
        .call(d3.axisBottom(x).ticks(10))
        .selectAll("text")
        .attr("font-size", 12);

    svg.append("g")
        .attr("transform", `translate(${margin.left},0)`)
        .call(d3.axisLeft(y).tickSize(0))
        .call(g => g.select(".domain").remove())
        .selectAll("text")
        .attr("font-size", 13);

    svg.append("g")
        .attr("class", "grid")
        .attr(
            "transform",
            `translate(0,${height - margin.bottom})`
        )
        .call(
            d3.axisBottom(x)
                .ticks(10)
                .tickSize(-(height - margin.top - margin.bottom))
                .tickFormat("")
        )
        .call(g => g.select(".domain").remove())
        .selectAll("line")
        .attr("stroke", "#eeeeee");

    svg.append("text")
        .attr("x", (margin.left + width - margin.right) / 2)
        .attr("y", height - 15)
        .attr("text-anchor", "middle")
        .attr("font-size", 14)
        .attr("fill", "#444444")
        .text("EV share of new car sales (%)");

    const bars = svg.selectAll(".bar")
        .data(topCountriesData)
        .join("rect")
        .attr("class", "bar")
        .attr("x", x(0))
        .attr("y", d => y(d.country))
        .attr("height", y.bandwidth())
        .attr("width", 0)
        .attr("fill", d => colors[d.region]);

    const labels = svg.selectAll(".value-label")
        .data(topCountriesData)
        .join("text")
        .attr("class", "value-label")
        .attr("x", x(0) + 6)
        .attr("y", d => y(d.country) + y.bandwidth() / 2)
        .attr("dominant-baseline", "middle")
        .attr("font-size", 13)
        .attr("font-weight", 600)
        .attr("fill", "#333333")
        .attr("opacity", 0)
        .text(d => `${d.share.toFixed(1)}%`);

    const legendData = [
        { region: "China", color: colors.China },
        { region: "Europe", color: colors.Europe },
        { region: "Asia", color: colors.Asia }
    ];

    const legend = svg.append("g")
        .attr("transform", "translate(745,80)");

    legend.append("text")
        .attr("font-weight", 600)
        .attr("font-size", 13)
        .text("Region");

    const legendRows = legend.selectAll(".legend-row")
        .data(legendData)
        .join("g")
        .attr("class", "legend-row")
        .attr("transform", (d, i) => `translate(0,${18 + i * 22})`);

    legendRows.append("rect")
        .attr("width", 12)
        .attr("height", 12)
        .attr("fill", d => d.color);

    legendRows.append("text")
        .attr("x", 18)
        .attr("y", 11)
        .attr("font-size", 12)
        .text(d => d.region);

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let played = false;

    function animateBars() {
        if (played) return;
        played = true;

        if (reducedMotion) {
            bars.attr("width", d => x(d.share) - x(0));

            labels
                .attr("x", d => x(d.share) + 6)
                .attr("opacity", 1);

            return;
        }

        bars.transition()
            .duration(750)
            .delay((d, i) => i * 140)
            .ease(d3.easeCubicOut)
            .attr("width", d => x(d.share) - x(0));

        labels.transition()
            .duration(300)
            .delay((d, i) => i * 140 + 650)
            .attr("x", d => x(d.share) + 6)
            .attr("opacity", 1);
    }

    image.style.display = "none";

    function checkVisibility() {
        if (played) return;

        if (panel && !panel.classList.contains("active")) {
            return;
        }

        const target = panel || figure;
        const rect = target.getBoundingClientRect();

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

createTopCountriesChart();
