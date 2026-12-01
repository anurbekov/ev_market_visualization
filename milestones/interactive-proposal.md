# Azatbek Nurbekov

## Description

For my static visualization project, I explored how the global electric vehicle market has grown and why adoption differs so much across countries. One thing that surprised me was how uneven the transition has been. Norway reached almost 97% EV sales share in 2025, China 53%, while the United States remained around 10%.

For my interactive project, I want to give users more freedom to explore the data themselves. Rather than showing a fixed set of countries and indicators, I would like users to select countries, choose indicators such as EV sales, market share, vehicle stock, and public charging infrastructure, and compare how these have changed over time.

I also want to include information about government policies that may have influenced EV adoption. For example, when a user selects Norway, China, or another country, they could see a short summary of major policies, such as tax exemptions, purchase subsidies, or charging infrastructure investments. This would help connect the differences in adoption to the policy decisions made by individual countries.

Finally, I would like to add a separate section focusing on the United States. Users could select individual states and compare EV registrations, charging infrastructure, and state-level incentives. I think it would be interesting to explore why states such as California have developed much larger EV markets than others.

My goal is to create an interactive data story that allows readers to move from global trends to individual countries and then explore differences within the United States.

## Technical Plan re: Option A/B/C/D

I'm planning to follow **Option B: Dynamic Ensemble**, with several connected interactive visualizations.

1. **Global EV trends:** A line chart where users can select countries, choose indicators, and compare changes over time. They could also switch between BEVs and PHEVs.
2. **Country comparison and policies:** An interactive scatterplot or bar chart comparing EV adoption and charging infrastructure. Selecting a country would display its main EV policies alongside the data.
3. **U.S. state-level exploration:** An interactive U.S. map where users can select states and compare EV registrations, public charging infrastructure, and government incentives.

I'm considering linking the visualizations so that selecting a country or state updates the relevant charts and information panels. Country comparisons and the U.S. state view may have separate controls because their data are at different geographic levels.

**Libraries and tools:**

- D3.js for charts, maps, transitions, and interactions
- JavaScript, HTML, and CSS for the webpage
- Python/pandas for cleaning and preparing the datasets
- TopoJSON for country and U.S. state boundaries

**Inspiration:**

- [Our World in Data — Electric Car Sales](https://ourworldindata.org/electric-car-sales): I like how readers can select countries and explore indicators across time without crowding the chart.
- [IEA Global EV Data Explorer](https://www.iea.org/data-and-statistics/data-tools/global-ev-data-explorer): Its metric and country selections are useful inspiration for the global comparison.
- [The Pudding](https://pudding.cool/): I like how interactive graphics and explanatory text work together as a narrative.

## Mockup

![Sketch of the proposed Global EV Explorer and U.S. State Explorer](interactive-mockup.svg)

The sketch shows two sections: a global explorer with country and indicator selectors, charts, and a policy-information panel; and a U.S. explorer with a clickable state map, state indicators, and state policy notes. The marks in the sketch are illustrative rather than real data.

## Data Sources

### Data Source 1: IEA Global EV Outlook 2026

URL: https://www.iea.org/data-and-statistics/data-product/global-ev-outlook-2026

Size: **Approximately 49,500 rows and 9–12 columns (preliminary estimate; exact count to be verified in the workbook).**

This is the dataset I used for my static project. It contains country-level data on the global electric vehicle market, including EV sales, EV stock, EV sales share, EV stock share, public charging points, vehicle types, powertrains, and yearly observations. I have already explored its historical data from 2010 through 2025. I plan to use it to examine global EV market growth and compare countries. For the policy summaries, I will research and cite individual policy sources rather than treat the numerical EV dataset as a policy database.

### Data Source 2: U.S. Department of Energy Alternative Fuels Data Center — Electric Vehicle Registrations by State

URL: https://afdc.energy.gov/data/search?q=electric

Size: **Approximately 50 state-level observations per snapshot (preliminary; exact row and column counts depend on the selected download).**

This dataset provides counts of light-duty electric vehicles registered across U.S. states. I plan to use it to compare EV markets across states and examine how geographically uneven the U.S. transition is. It will be especially useful for comparing California with other states and exploring whether differences in EV adoption are associated with policies or charging infrastructure. I will label the reference year clearly.

### Data Source 3: U.S. Department of Energy Alternative Fuels Data Center — Charging Stations and EV Laws/Incentives

Charging data URL: https://afdc.energy.gov/data_download/new

Laws and incentives URL: https://afdc.energy.gov/data/categories/laws-incentives

Size: **Station-level charging dataset: tens of thousands of records, estimate only; exact rows and columns to be determined after selecting an EV-only extract. Laws/incentives data: exact dimensions to be confirmed.**

The Alternative Fueling Station Locator contains information on public EV charging stations, including their locations and charging equipment. I plan to aggregate the number of public charging ports by state and compare those totals with EV registrations, where the dates and definitions are compatible. The laws and incentives information will help me add short, sourced descriptions of state policies, such as purchase incentives and charging investments. These comparisons will be descriptive rather than causal.

## Questions

1. Is Option B appropriate for three connected interactive visualizations, including a country-level section and a separate U.S. state-level map?
2. Would you recommend keeping the global and U.S. sections mostly separate, or linking them through a shared comparison panel?
3. For policy information, would a panel that updates when a country or state is selected work better than annotating individual policy changes directly on the charts?
