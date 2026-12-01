
/* EV policies from CSV */

const policyAliases = {
    "United States": "United States of America",
    "USA": "United States of America",
    "Russian Federation": "Russia",
    "Korea": "South Korea",
    "Republic of Korea": "South Korea",
    "Vietnam": "Viet Nam",
    "Lao PDR": "Laos",
    "Turkey": "Türkiye",
    "Czech Republic": "Czechia"
};

/* load policy data */

const policyDataPromise = d3.csv("data/ev_policies.csv")
    .catch(error => {
        console.error("Cannot load policy CSV:", error);
        return null;
    });

let currentPolicyRequest = 0;

/* display country policies */

async function renderCountryPolicies(container, name) {

    const request = ++currentPolicyRequest;
    const country = policyAliases[name] || name;

    container.selectAll("*").remove();

    container.append("p")
        .attr("class", "policy-empty")
        .text("Loading policies...");

    const rows = await policyDataPromise;

    if (request !== currentPolicyRequest) return;

    container.selectAll("*").remove();

    if (!rows) {
        container.append("p")
            .attr("class", "policy-empty")
            .text("Could not load policy data.");
        return;
    }

    const policies = rows.filter(d => d.country === country);

    if (!policies.length) {
        container.append("p")
            .attr("class", "policy-empty")
            .text("Policy information is not available for this country.");
        return;
    }

    container.append("p")
        .attr("class", "policy-count")
        .text(
            `${policies.length} policy ${
                policies.length === 1 ? "record" : "records"
            }`
        );

    const cards = container.selectAll(".policy-card")
        .data(policies)
        .join("div")
        .attr("class", "policy-card");

    cards.append("div")
        .attr("class", "policy-type")
        .text(d => d.policy_type);

    cards.append("h4")
        .text(d => d.policy_name);

    cards.append("p")
        .attr("class", "policy-period")
        .text(d => d.period);

    cards.append("p")
        .attr("class", "policy-description")
        .text(d => d.description);

    cards.filter(d => d.source_url)
        .append("a")
        .attr("href", d => d.source_url)
        .attr("target", "_blank")
        .attr("rel", "noopener noreferrer")
        .text(d => `Source: ${d.source}`);

    cards.filter(d =>
        d.review_status === "check details before publication"
    )
        .append("p")
        .attr("class", "policy-period")
        .text("Details require verification before publication.");
}
