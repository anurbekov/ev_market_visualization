# Azatbek Nurbekov

## Milestone 2: Interactive Visualization Progress

### Description

For my interactive project, I am continuing to explore the global electric vehicle market and the differences in EV adoption across countries. My original idea was to allow users to explore EV sales, market share, vehicle stock, charging infrastructure, and government policies.

Since Milestone 1, I have started building the website using HTML, CSS, JavaScript, and D3.js. I decided to use a scrollytelling format similar to my static visualization project. As users scroll down the page, visualizations appear alongside the explanations. I wanted to keep the narrative from my original project while making the charts more interactive.

### Progress So Far

I have converted several charts from my static project into SVG visualizations using D3.js.

The global EV sales and market share charts now have animated lines. I also created a grouped bar chart comparing BEV and PHEV sales from 2015 to 2025, a line chart comparing EV adoption in China, Europe, the United States, and Japan, and a horizontal bar chart showing the countries with the highest EV sales shares in 2025.

For charging infrastructure, I created an animated stacked bar chart comparing public charging points in China, Europe, and the United States.

I also developed an interactive scatterplot comparing electric car stock and public charging infrastructure across countries. Users can switch between linear and logarithmic scales, highlight individual countries, and choose whether to include China. Hovering over a point displays information about EV stock, charging points, and the number of cars per charger.

The most important part of my progress is the interactive world map. I used D3.js and TopoJSON to create a map where users can click on individual countries. Countries with available data are shown in green, while countries without data are gray and cannot be selected.

When a user selects a country, an information panel appears with a summary of government policies related to electric vehicles. For example, the panel can show purchase incentives, tax exemptions, charging infrastructure investments, or other policy measures.

I created a separate CSV file to store policy information for approximately 60 countries. The website reads this file using D3, so I can update or add policies without changing the JavaScript code. The policy descriptions are still preliminary, and some need further verification.

### Technical Implementation

I am using:

- **D3.js** to build SVG charts, animations, scales, axes, and interactive features.
- **TopoJSON** for the world map and country boundaries.
- **HTML and CSS** for the webpage layout and scrollytelling design.
- **JavaScript** for user interactions, including country selection, tooltips, and information panels.
- **CSV files** to store policy information separately from the visualization code.

I have organized the project into separate JavaScript files for the different charts, the world map, and the policy information. This has made it easier to work on individual components without changing the rest of the website.

### Design Decisions

One design decision was to combine scrollytelling with interactive exploration. The first sections guide readers through the main findings, while the map and scatterplot give users more freedom to explore the data.

I also decided to make the world map full-width rather than displaying it beside the narrative text. This gives users more space to explore individual countries.

Initially, clicking on a country moved the page down to its information panel. I changed this to a floating panel so that users can select different countries without scrolling back and forth.

Another decision was to show countries without available data in gray and disable interaction for them. I think this makes the map easier to understand and avoids giving the impression that data are available for every country.

### Challenges

One challenge has been integrating different D3 visualizations into the scrollytelling layout. Some charts required additional adjustments to their sizes and positioning.

I also had to work on logarithmic axes for the scatterplot because the default tick labels were too crowded. I changed the axis ticks to make the chart more readable.

Another challenge has been managing the policy data. Different countries have different types of incentives, and some policies have expired or changed over time. I am keeping the policy information in a separate CSV file and plan to verify the dates, descriptions, and sources before the final submission.

### Next Steps

My next priority is to improve the policy information and adding more detailed summaries for selected countries.

I also plan to continue developing the user-controlled comparisons proposed in Milestone 1, particularly the ability to select countries and indicators for time-series comparisons.

If time allows, I would like to add a separate section focusing on the United States, where users could compare states by EV registrations, charging infrastructure, and incentives using data from the U.S. Department of Energy.

I also need to test the website, check the interactions, and improve the overall presentation.

### Data Sources

**International Energy Agency (IEA), Global EV Outlook 2026**

https://www.iea.org/data-and-statistics/data-product/global-ev-outlook-2026

Used for EV sales, market share, vehicle stock, charging infrastructure, and country comparisons.

**IEA Global EV Policy Explorer**

https://www.iea.org/data-and-statistics/data-tools/global-ev-policy-explorer

Used as a reference for government policies related to EV adoption and charging infrastructure.

**U.S. Department of Energy Alternative Fuels Data Center**

https://afdc.energy.gov/

Planned source for the U.S. state-level section.

### Questions

2. Would it be better to focus on improving the existing global visualizations and policy information, or prioritize adding the U.S. state-level section?
4. How much policy detail should I include for each country without making the information panel too crowded?