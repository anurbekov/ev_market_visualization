
/* EV stock and charging infrastructure */

const scatterData = [
    { country: "Australia", stock: 430000, chargers: 11100 },
    { country: "Austria", stock: 350000, chargers: 35900 },
    { country: "Belgium", stock: 770000, chargers: 95200 },
    { country: "Brazil", stock: 400000, chargers: 16900 },
    { country: "Canada", stock: 1000000, chargers: 38100 },
    { country: "Chile", stock: 20000, chargers: 2090 },
    { country: "China", stock: 44000000, chargers: 4680000 },
    { country: "Colombia", stock: 50000, chargers: 1330 },
    { country: "Costa Rica", stock: 35000, chargers: 1740 },
    { country: "Denmark", stock: 670000, chargers: 51600 },
    { country: "Finland", stock: 350000, chargers: 20100 },
    { country: "France", stock: 2200000, chargers: 190000 },
    { country: "Germany", stock: 3100000, chargers: 199000 },
    { country: "Greece", stock: 59000, chargers: 8640 },
    { country: "Iceland", stock: 64000, chargers: 3200 },
    { country: "India", stock: 410000, chargers: 88000 },
    { country: "Indonesia", stock: 190000, chargers: 4620 },
    { country: "Israel", stock: 320000, chargers: 11700 },
    { country: "Italy", stock: 690000, chargers: 68500 },
    { country: "Japan", stock: 720000, chargers: 39000 },
    { country: "Jordan", stock: 14000, chargers: 892 },
    { country: "South Korea", stock: 840000, chargers: 491170 },
    { country: "Malaysia", stock: 110000, chargers: 5700 },
    { country: "Mexico", stock: 160000, chargers: 4120 },
    { country: "Netherlands", stock: 1200000, chargers: 207300 },
    { country: "New Zealand", stock: 130000, chargers: 1470 },
    { country: "Norway", stock: 1100000, chargers: 31200 },
    { country: "Philippines", stock: 35000, chargers: 274 },
    { country: "Poland", stock: 240000, chargers: 11800 },
    { country: "Portugal", stock: 330000, chargers: 15200 },
    { country: "Russia", stock: 84000, chargers: 9899 },
    { country: "Singapore", stock: 50000, chargers: 1223 },
    { country: "South Africa", stock: 9200, chargers: 917 },
    { country: "Spain", stock: 630000, chargers: 53600 },
    { country: "Sweden", stock: 810000, chargers: 62200 },
    { country: "Switzerland", stock: 400000, chargers: 17200 },
    { country: "Thailand", stock: 370000, chargers: 11900 },
    { country: "Turkiye", stock: 420000, chargers: 36100 },
    { country: "USA", stock: 7800000, chargers: 240000 },
    { country: "United Arab Emirates", stock: 200000, chargers: 1400 },
    { country: "United Kingdom", stock: 2500000, chargers: 116000 },
    { country: "Uruguay", stock: 24000, chargers: 160 },
    { country: "Viet Nam", stock: 280000, chargers: 32000 }
];

function createScatterChart() {

    const image = document.querySelector(
        'img[src="images/6.png"]'
    );

    if (!image || typeof d3 === "undefined") return;

    const figure = image.closest("figure");

    const container = d3.select(figure)
        .insert("div", "img")
        .attr("class", "scatter-container");

    /* controls */

    const controls = container.append("div")
        .attr("class", "scatter-controls");

    controls.html(`
        <label>
            Axis scale
            <select class="scatter-scale">
                <option value="linear">Linear</option>
                <option value="log">Logarithmic</option>
            </select>
        </label>

        <label>
            Highlight country
            <select class="scatter-country">
                <option value="all">All countries</option>
            </select>
        </label>

        <label class="scatter-check">
            <input type="checkbox" class="scatter-china">
            Include China
        </label>
    `);

    const scaleSelect = controls.select(".scatter-scale");
    const countrySelect = controls.select(".scatter-country");
    const chinaCheck = controls.select(".scatter-china");

    countrySelect.selectAll("option.country-option")
        .data([...scatterData].sort((a, b) =>
            a.country.localeCompare(b.country)
        ))
        .join("option")
        .attr("class", "country-option")
        .attr("value", d => d.country)
        .text(d => d.country);

    /* chart */

    const width = 850;
    const height = 510;

    const margin = {
        top: 35,
        right: 65,
        bottom: 75,
        left: 100
    };

    const svg = container.append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("role", "img")
        .attr("aria-label",
            "Electric car stock and public charging points in 2025"
        );

    const gridGroup = svg.append("g");
    const xAxisGroup = svg.append("g");
    const yAxisGroup = svg.append("g");
    const pointsGroup = svg.append("g");
    const labelsGroup = svg.append("g");

    svg.append("text")
        .attr("x", width / 2)
        .attr("y", height - 15)
        .attr("text-anchor", "middle")
        .attr("font-size", 15)
        .attr("fill", "#444")
        .text("Electric car stock");

    svg.append("text")
        .attr("transform",
            `translate(22,${height / 2}) rotate(-90)`
        )
        .attr("text-anchor", "middle")
        .attr("font-size", 15)
        .attr("fill", "#444")
        .text("Public charging points");

    /* tooltip */

    const tooltip = container.append("div")
        .attr("class", "scatter-tooltip")
        .style("display", "none");

    const formatNumber = d3.format(",");
    const formatAxis = d3.format("~s");

    let currentScale = "linear";
    let selectedCountry = "all";
    let includeChina = false;

    /* data filtering */

    function visibleData() {
        return scatterData.filter(d =>
            includeChina || d.country !== "China"
        );
    }

    /* logarithmic ticks */

    function logTicks(scale) {
        const [min, max] = scale.domain();

        const ticks = [];

        const start = Math.floor(Math.log10(min));
        const end = Math.ceil(Math.log10(max));

        for (let power = start; power <= end; power++) {
            const value = Math.pow(10, power);

            if (value >= min && value <= max) {
                ticks.push(value);
            }
        }

        return ticks;
    }

    /* tooltip behavior */

    function moveTooltip(event) {
        const rect = container.node().getBoundingClientRect();

        const tooltipWidth = tooltip.node().offsetWidth;
        const tooltipHeight = tooltip.node().offsetHeight;

        let left = event.clientX - rect.left + 15;
        let top = event.clientY - rect.top - tooltipHeight - 12;

        if (left + tooltipWidth > rect.width) {
            left = event.clientX - rect.left - tooltipWidth - 15;
        }

        left = Math.max(0, left);
        top = Math.max(0, top);

        tooltip
            .style("left", `${left}px`)
            .style("top", `${top}px`);
    }

    function showTooltip(event, d) {
        const ratio = d.stock / d.chargers;

        tooltip.html(`
            <strong>${d.country}</strong>
            <div>EVs: ${formatNumber(d.stock)}</div>
            <div>Public chargers: ${formatNumber(d.chargers)}</div>
            <div>${ratio.toFixed(1)} cars per charger</div>
        `);

        tooltip.style("display", "block");

        moveTooltip(event);
    }

    function hideTooltip() {
        tooltip.style("display", "none");
    }

    /* update chart */

    function render(animate = false) {

        const data = visibleData();

        const maxStock = d3.max(data, d => d.stock);
        const maxChargers = d3.max(data, d => d.chargers);

        let x;
        let y;

        if (currentScale === "log") {

            x = d3.scaleLog()
                .domain([
                    Math.max(1, d3.min(data, d => d.stock) / 1.5),
                    maxStock * 1.3
                ])
                .range([margin.left, width - margin.right]);

            y = d3.scaleLog()
                .domain([
                    Math.max(1, d3.min(data, d => d.chargers) / 1.5),
                    maxChargers * 1.3
                ])
                .range([height - margin.bottom, margin.top]);

        } else {

            x = d3.scaleLinear()
                .domain([0, maxStock * 1.08])
                .range([margin.left, width - margin.right]);

            y = d3.scaleLinear()
                .domain([0, maxChargers * 1.1])
                .range([height - margin.bottom, margin.top]);
        }

        /* axis ticks */

        const xTicks = currentScale === "log"
            ? logTicks(x)
            : x.ticks(5);

        const yTicks = currentScale === "log"
            ? logTicks(y)
            : y.ticks(5);

        const xAxis = d3.axisBottom(x)
            .tickValues(xTicks)
            .tickFormat(formatAxis)
            .tickSizeOuter(0);

        const yAxis = d3.axisLeft(y)
            .tickValues(yTicks)
            .tickFormat(formatAxis)
            .tickSizeOuter(0);

        xAxisGroup
            .attr("transform",
                `translate(0,${height - margin.bottom})`
            )
            .call(xAxis);

        yAxisGroup
            .attr("transform",
                `translate(${margin.left},0)`
            )
            .call(yAxis);

        xAxisGroup.selectAll("text")
            .attr("font-size", 15);

        yAxisGroup.selectAll("text")
            .attr("font-size", 15);

        /* grid */

        gridGroup
            .attr("transform",
                `translate(${margin.left},0)`
            )
            .call(
                d3.axisLeft(y)
                    .tickValues(yTicks)
                    .tickSize(
                        -(width - margin.left - margin.right)
                    )
                    .tickFormat("")
            );

        gridGroup.selectAll("line")
            .attr("stroke", "#e8eceb")
            .attr("stroke-width", 1);

        gridGroup.select(".domain").remove();

        /* points */

        const points = pointsGroup.selectAll("circle")
            .data(data, d => d.country)
            .join(
                enter => enter.append("circle")
                    .attr("r", 0),
                update => update,
                exit => exit.remove()
            )
            .attr("cx", d => x(d.stock))
            .attr("cy", d => y(d.chargers))
            .attr("fill", d =>
                d.country === selectedCountry
                    ? "#d97732"
                    : "#4c9c88"
            )
            .attr("stroke", "#ffffff")
            .attr("stroke-width", 1.5)
            .attr("opacity", d =>
                selectedCountry === "all" ||
                selectedCountry === d.country
                    ? 0.95
                    : 0.18
            )
            .attr("tabindex", 0)
            .style("cursor", "pointer")
            .on("mouseenter", function(event, d) {
                d3.select(this)
                    .interrupt()
                    .attr("r", 9)
                    .attr("opacity", 1);

                showTooltip(event, d);
            })
            .on("mousemove", moveTooltip)
            .on("mouseleave", function() {
                d3.select(this).attr("r", 6);
                hideTooltip();
            })
            .on("focus", function(event, d) {
                d3.select(this).attr("r", 9);
                showTooltip(event, d);
            })
            .on("blur", function() {
                d3.select(this).attr("r", 6);
                hideTooltip();
            });

        points.interrupt();

        if (animate) {
            points
                .attr("r", 0)
                .transition()
                .duration(700)
                .delay((d, i) => i * 25)
                .attr("r", 6);
        } else {
            points.attr("r", 6);
        }

        /* country labels */

        const importantCountries = [
            "South Korea",
            "Netherlands",
            "Germany",
            "France",
            "United Kingdom",
            "USA",
            "China"
        ];

        const candidateLabels = data.filter(d =>
            importantCountries.includes(d.country) ||
            d.country === selectedCountry
        ).sort((a, b) =>
            (a.country === selectedCountry ? -1 : 0) -
            (b.country === selectedCountry ? -1 : 0)
        );

        // Avoid overlapping labels instead of trying to label every point.
        // All country names remain available from the dropdown and tooltips.
        const occupied = [];
        const labelData = candidateLabels.filter(d => {
            const px = x(d.stock);
            const py = y(d.chargers) - 10;
            const textWidth = d.country.length * 7.8;
            const onLeft = px > width - margin.right - 105;
            const left = onLeft ? px - 10 - textWidth : px + 10;
            const right = left + textWidth;
            const top = py - 16;
            const bottom = py + 3;
            if (left < margin.left || right > width - 6 || top < 10) return false;
            const intersects = occupied.some(r =>
                left < r.right + 8 && right + 8 > r.left &&
                top < r.bottom + 7 && bottom + 7 > r.top
            );
            if (intersects) return false;
            occupied.push({left, right, top, bottom});
            return true;
        });

        const labels = labelsGroup.selectAll("text")
            .data(labelData, d => d.country)
            .join("text")
            .attr("x", d => {
                const position = x(d.stock);
                return position > width - margin.right - 95
                    ? position - 10
                    : position + 10;
            })
            .attr("y", d => y(d.chargers) - 10)
            .attr("text-anchor", d =>
                x(d.stock) > width - margin.right - 95
                    ? "end"
                    : "start"
            )
            .attr("font-size", 15)
            .attr("fill", "#3f554e")
            .attr("opacity", d =>
                selectedCountry === "all" ||
                selectedCountry === d.country
                    ? 1
                    : 0.15
            )
            .text(d => d.country);

        if (animate) {
            labels
                .attr("opacity", 0)
                .transition()
                .delay(900)
                .duration(400)
                .attr("opacity", d =>
                    selectedCountry === "all" ||
                    selectedCountry === d.country
                        ? 1
                        : 0.15
                );
        }
    }

    /* controls events */

    scaleSelect.on("change", function() {
        currentScale = this.value;
        hideTooltip();
        render();
    });

    countrySelect.on("change", function() {
        selectedCountry = this.value;

        if (selectedCountry === "China" && !includeChina) {
            includeChina = true;
            chinaCheck.property("checked", true);
        }

        hideTooltip();
        render();
    });

    chinaCheck.on("change", function() {
        includeChina = this.checked;

        if (!includeChina && selectedCountry === "China") {
            selectedCountry = "all";
            countrySelect.property("value", "all");
        }

        hideTooltip();
        render();
    });

    /* initial chart */

    image.style.display = "none";

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    render(!reduceMotion);
}

createScatterChart();
