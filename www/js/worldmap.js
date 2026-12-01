
/* interactive world map */

/* EV sales share by country, 2025 */

const evShare2025 = new Map([
    [578, 97], [208, 71], [524, 68], [352, 62],
    [752, 61], [528, 58], [246, 57], [156, 53],
    [56, 44], [702, 40], [704, 40], [620, 38],
    [418, 36], [826, 35], [442, 35], [756, 34],
    [372, 34], [40, 31], [276, 30], [858, 28],
    [250, 26], [764, 23], [792, 22], [376, 21],
    [724, 20], [428, 19], [440, 18], [233, 17],
    [188, 17], [196, 15], [36, 15], [705, 15],
    [360, 15], [616, 14], [348, 14], [300, 14],
    [380, 13], [554, 12], [400, 12], [410, 11],
    [124, 11], [170, 10], [608, 10], [203, 10],
    [840, 10], [703, 9.1], [76, 9], [784, 9],
    [458, 7], [484, 7], [100, 6], [860, 6],
    [642, 5.6], [191, 5.4], [116, 5], [356, 4],
    [152, 4], [392, 3], [643, 2], [710, 0.88]
]);

async function createWorldMap() {

    const container = d3.select("#world-map");

    if (container.empty()) return;

    const width = 1100;
    const height = 590;

    const noDataColor = "#D9D9D9";
    const selectedColor = "#075E4F";


    function getEVShare(country) {
        return evShare2025.get(Number(country.id));
    }

    /* svg */

    const svg = container.append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("role", "group")
        .attr("aria-label", "Interactive world map of EV sales share in 2025");

    const mapGroup = svg.append("g");

    /* country information */

    const info = d3.select("#country-information");
    const countryTitle = d3.select("#selected-country");
    const countryDetails = d3.select("#country-details");

    let selectedCountryId = null;

    /* close country information */

    d3.select("#close-country-info")
        .on("click", function() {

            info.attr("hidden", true);

            selectedCountryId = null;

            updateColors();
        });

    /* tooltip */

    const tooltip = container.append("div")
        .attr("class", "world-map-tooltip")
        .style("display", "none");

    let countryPaths;

    /* update map colors */

    function updateColors() {

        if (!countryPaths) return;

        countryPaths
            .classed("selected", d =>
                String(d.id) === selectedCountryId
            )
            .attr("fill", d => {

                const share = getEVShare(d);

                if (share === undefined) {
                    return noDataColor;
                }

                if (String(d.id) === selectedCountryId) {
                    return selectedColor;
                }

                return "#6FAF9F";
            });
    }

    /* select country */

    function selectCountry(d) {

        const share = getEVShare(d);

        if (share === undefined) return;

        selectedCountryId = String(d.id);

        updateColors();

        info.attr("hidden", null);

        countryTitle.text(d.properties.name);

        renderCountryPolicies(countryDetails, d.properties.name);
        tooltip.style("display", "none");
    }

    /* load world map */

    try {

        const world = await d3.json(
            "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
        );

        const countries = topojson.feature(
            world,
            world.objects.countries
        );

        const projection = d3.geoEqualEarth()
            .fitExtent(
                [[15, 15], [width - 15, height - 15]],
                countries
            );

        const path = d3.geoPath(projection);

        /* draw countries */

        countryPaths = mapGroup.selectAll(".map-country")
            .data(countries.features)
            .join("path")
            .attr("class", "map-country")
            .attr("d", path)
            .attr("stroke", "#ffffff")
            .attr("stroke-width", 0.7)
            .attr("tabindex", d =>
                getEVShare(d) === undefined ? -1 : 0
            )
            .attr("role", d =>
                getEVShare(d) === undefined ? null : "button"
            )
            .attr("aria-label", d => {

                const share = getEVShare(d);

                if (share === undefined) return null;

                return `Select ${d.properties.name}, ${share}% EV sales share`;
            })
            .classed("no-data", d =>
                getEVShare(d) === undefined
            )
            .style("cursor", d =>
                getEVShare(d) === undefined
                    ? "default"
                    : "pointer"
            );

        updateColors();

        /* country interaction */

        countryPaths
            .on("mouseenter", function(event, d) {

                const share = getEVShare(d);

                if (share === undefined) return;

                d3.select(this)
                    .classed("hovered", true);

                tooltip
                    .style("display", "block")
                    .text(d.properties.name);

            })

            .on("mousemove", function(event, d) {

                if (getEVShare(d) === undefined) return;

                const rect = container.node()
                    .getBoundingClientRect();

                const tooltipWidth = tooltip.node().offsetWidth;

                let left = event.clientX - rect.left + 12;
                let top = event.clientY - rect.top - 35;

                if (left + tooltipWidth > rect.width) {
                    left = event.clientX - rect.left - tooltipWidth - 12;
                }

                tooltip
                    .style("left", `${Math.max(0, left)}px`)
                    .style("top", `${Math.max(0, top)}px`);
            })

            .on("mouseleave", function() {

                d3.select(this)
                    .classed("hovered", false);

                tooltip.style("display", "none");
            })

            .on("click", function(event, d) {

                if (getEVShare(d) === undefined) return;

                selectCountry(d);
            })

            .on("keydown", function(event, d) {

                if (getEVShare(d) === undefined) return;

                if (event.key === "Enter" ||
                    event.key === " ") {

                    event.preventDefault();

                    selectCountry(d);
                }
            });

        /* instruction */

        svg.append("text")
            .attr("x", width / 2)
            .attr("y", height - 8)
            .attr("text-anchor", "middle")
            .attr("font-size", 12)
            .attr("fill", "#697a75")
            .text("Click on a green country to view its information.");

    } catch (error) {

        console.error("World map loading failed:", error);

        container.append("p")
            .text("Unable to load the world map.");
    }
}

createWorldMap();
