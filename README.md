# Global EV Market and Charging Infrastructure

An interactive data visualization project by Azatbek Nurbekov for the University of Chicago Data Visualization course.

## Overview

This project explores global electric vehicle adoption, charging infrastructure, and government EV policies using data from the IEA Global EV Outlook 2026.

The website combines scrollytelling with interactive D3.js visualizations, including animated charts, a country comparison scatterplot, and a clickable world map with policy information.

## Features

- Animated charts showing global EV sales, market share, and BEV/PHEV trends.
- Comparisons of major EV markets and charging infrastructure.
- Interactive scatterplot with linear/logarithmic scales, country highlighting, and tooltips.
- Interactive world map with country selection and EV policy summaries loaded from CSV.

## Tools

D3.js, TopoJSON, JavaScript, HTML, CSS, Python, and pandas.

## Data Sources

- [IEA Global EV Outlook 2026](https://www.iea.org/data-and-statistics/data-product/global-ev-outlook-2026)
- [IEA Global EV Policy Explorer](https://www.iea.org/data-and-statistics/data-tools/global-ev-policy-explorer)


## Run Locally

From the project root:

```bash
python3 -m http.server 8000 --directory www
```

Open `http://localhost:8000/` in your browser.

## Project Structure

- `data/` — source data
- `milestones/` — project proposals and progress reports
- `notebooks/` — data analysis and static visualization
- `www/` — interactive website, JavaScript, CSS, images, and policy CSV

## Next Steps
improve the interactive comparisons, and explore adding U.S. state-level EV data.