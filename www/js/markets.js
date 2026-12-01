
/* major markets chart */

const marketsData = [
    {
        name: "China",
        color: "#D62728",
        values: [0, 0, 0.1, 0.1, 0.4, 1, 1.5, 2.1, 4.8, 5, 5.8, 17, 29, 38, 48, 53]
    },
    {
        name: "Europe",
        color: "#1F77B4",
        values: [0.1, 0.2, 0.4, 0.5, 0.6, 1, 1.1, 1.3, 1.8, 3, 10, 17, 21, 22, 21, 28]
    },
    {
        name: "USA",
        color: "#9467BD",
        values: [0, 0.1, 0.3, 0.6, 0.7, 0.7, 0.9, 1.2, 2.1, 2, 2, 4.5, 7.5, 10, 10, 10]
    },
    {
        name: "Japan",
        color: "#2CA02C",
        values: [0, 0.1, 0.1, 0.1, 0.2, 0.4, 0.5, 0.8, 1, 0.8, 0.7, 1, 2, 3.5, 3, 3]
    }
];

function createMarketsChart() {
    const image = document.querySelector(
        '#markets img[src="images/2.png"]'
    );

    if (!image || typeof d3 === "undefined") return;

    const figure = image.closest("figure");
    const panel = figure.closest(".scrolly-visual");

    const width = 850;
    const height = 480;

    const margin = {
        top: 65,
        right: 110,
        bottom: 65,
        left: 75
    };

    const years = d3.range(2010, 2026);

    const svg = d3.select(figure)
        .insert("svg", "img")
        .attr("class", "markets-svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("role", "img")
        .attr(
            "aria-label",
            "Electric car sales share in China, Europe, USA and Japan"
        );

    const x = d3.scaleLinear()
        .domain([2010, 2025])
        .range([margin.left, width - margin.right]);

    const y = d3.scaleLinear()
        .domain([0, 55])
        .range([height - margin.bottom, margin.top]);

    svg.append("g")
        .attr("transform", `translate(0,${height - margin.bottom})`)
        .call(
            d3.axisBottom(x)
                .tickValues([2010, 2013, 2016, 2019, 2022, 2025])
                .tickFormat(d3.format("d"))
        )
        .call(g => g.select(".domain").remove());

    svg.append("g")
        .attr("transform", `translate(${margin.left},0)`)
        .call(d3.axisLeft(y).ticks(6))
        .call(g => g.select(".domain").remove());

    svg.append("g")
        .attr("transform", `translate(${margin.left},0)`)
        .call(
            d3.axisLeft(y)
                .ticks(6)
                .tickSize(-(width - margin.left - margin.right))
                .tickFormat("")
        )
        .call(g => g.select(".domain").remove())
        .selectAll("line")
        .attr("stroke", "#e5e7eb");

    svg.append("text")
        .attr("x", margin.left)
        .attr("y", 28)
        .attr("font-size", 19)
        .attr("font-weight", 600)
        .attr("fill", "#222222")
        .text("Share of new car sales that are electric in major markets");

    svg.append("text")
        .attr("x", 20)
        .attr("y", height / 2)
        .attr("transform", `rotate(-90,20,${height / 2})`)
        .attr("text-anchor", "middle")
        .attr("font-size", 13)
        .attr("fill", "#555555")
        .text("EV sales share (%)");

    const line = d3.line()
        .x(d => x(d.year))
        .y(d => y(d.share));

    const series = marketsData.map(market => ({
        name: market.name,
        color: market.color,
        values: market.values.map((share, index) => ({
            year: years[index],
            share
        }))
    }));

    const paths = svg.selectAll(".market-line")
        .data(series)
        .join("path")
        .attr("class", "market-line")
        .attr("d", d => line(d.values))
        .attr("fill", "none")
        .attr("stroke", d => d.color)
        .attr("stroke-width", 3.5)
        .attr("stroke-linecap", "round")
        .attr("stroke-linejoin", "round");

    const legend = svg.append("g")
        .attr("transform", `translate(${width - 95},90)`);

    const legendRows = legend.selectAll("g")
        .data(series)
        .join("g")
        .attr("transform", (d, i) => `translate(0,${i * 28})`);

    legendRows.append("circle")
        .attr("r", 5)
        .attr("fill", d => d.color);

    legendRows.append("text")
        .attr("x", 12)
        .attr("y", 4)
        .attr("font-size", 13)
        .attr("fill", "#333333")
        .text(d => d.name);

    let played = false;

    function animateLines() {
        if (played) return;
        played = true;

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reduceMotion) return;

        paths.each(function() {
            const length = this.getTotalLength();

            d3.select(this)
                .attr("stroke-dasharray", `${length} ${length}`)
                .attr("stroke-dashoffset", length)
                .transition()
                .duration(2800)
                .ease(d3.easeCubicInOut)
                .attr("stroke-dashoffset", 0);
        });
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
            animateLines();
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

createMarketsChart();
