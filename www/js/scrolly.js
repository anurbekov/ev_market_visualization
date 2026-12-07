// Keep the editorial reading order on narrow screens, where a sticky plot
// can cover the text. Desktop uses a two-column linked chart narrative.
const useScrollytelling = window.matchMedia('(min-width: 851px)').matches;
if (useScrollytelling) {
const scrollySections = [
            "#growth",
            "#markets",
            "#infrastructure",
            "#global-pattern"
        ];

        const scrollyScenes = [];

        scrollySections.forEach((selector) => {
            const section = document.querySelector(selector);

            if (!section) {
                return;
            }

            const nodes = Array.from(section.children);
            const visuals = nodes.filter((node) =>
                node.tagName === "FIGURE" ||
                node.classList.contains("chart-grid")
            );

            if (visuals.length === 0) {
                return;
            }

            const scrolly = document.createElement("div");
            scrolly.className = "scrolly";

            const graphic = document.createElement("div");
            graphic.className = "scrolly-graphic";

            const text = document.createElement("div");
            text.className = "scrolly-text";

            scrolly.appendChild(graphic);
            scrolly.appendChild(text);

            const visualPanels = [];
            const steps = [];
            let currentVisual = 0;

            nodes.forEach((node) => {
                if (node.tagName === "H2") {
                    return;
                }

                if (
                    node.tagName === "FIGURE" ||
                    node.classList.contains("chart-grid")
                ) {
                    const panel = document.createElement("div");
                    panel.className = "scrolly-visual";
                    panel.appendChild(node);
                    graphic.appendChild(panel);
                    visualPanels.push(panel);
                    currentVisual = visualPanels.length - 1;
                    return;
                }

                if (
                    node.classList.contains("source") &&
                    visualPanels.length > 0
                ) {
                    visualPanels[currentVisual].appendChild(node);
                    return;
                }

                // Group consecutive paragraphs that share one chart into a
                // single narrative block; switch only when the chart changes.
                const lastStep = steps[steps.length - 1];
                const canAppend = lastStep &&
                    Number(lastStep.dataset.visual) === currentVisual;
                if (canAppend) {
                    lastStep.appendChild(node);
                } else {
                    const step = document.createElement("div");
                    step.className = "scrolly-step";
                    step.dataset.visual = currentVisual;
                    step.appendChild(node);
                    text.appendChild(step);
                    steps.push(step);
                }
            });

            section.appendChild(scrolly);
            scrollyScenes.push({
                steps,
                visualPanels,
                activeStep: -1,
                activeVisual: -1
            });
        });

        function activateScene(scene, stepIndex) {
            if (stepIndex < 0 || stepIndex >= scene.steps.length) {
                return;
            }

            if (scene.activeStep === stepIndex) {
                return;
            }

            scene.activeStep = stepIndex;
            const visualIndex = Number(scene.steps[stepIndex].dataset.visual);

            scene.steps.forEach((step, index) => {
                step.classList.toggle("active", index === stepIndex);
            });

            if (scene.activeVisual !== visualIndex) {
                scene.activeVisual = visualIndex;
                scene.visualPanels.forEach((panel, index) => {
                    panel.classList.toggle("active", index === visualIndex);
                });
            }
        }

        function updateScrollytelling() {
            const viewportCenter = window.innerHeight * 0.55;

            scrollyScenes.forEach((scene) => {
                let closestIndex = 0;
                let closestDistance = Infinity;

                scene.steps.forEach((step, index) => {
                    const rect = step.getBoundingClientRect();
                    let distance = 0;

                    if (viewportCenter < rect.top) {
                        distance = rect.top - viewportCenter;
                    } else if (viewportCenter > rect.bottom) {
                        distance = viewportCenter - rect.bottom;
                    }

                    if (distance < closestDistance) {
                        closestDistance = distance;
                        closestIndex = index;
                    }
                });

                activateScene(scene, closestIndex);
            });
        }

        let scrollScheduled = false;

        function scheduleScrollytelling() {
            if (scrollScheduled) {
                return;
            }

            scrollScheduled = true;
            requestAnimationFrame(() => {
                updateScrollytelling();
                scrollScheduled = false;
            });
        }

        window.addEventListener("scroll", scheduleScrollytelling, { passive: true });
        window.addEventListener("resize", scheduleScrollytelling);
        updateScrollytelling();

}
// Keep layouts consistent if viewport crosses mobile/desktop threshold.
const scrollyMedia = window.matchMedia('(min-width: 851px)');
scrollyMedia.addEventListener('change', () => window.location.reload());
