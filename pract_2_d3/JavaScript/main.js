document.addEventListener("DOMContentLoaded", function () {
    const width = 600;
    const height = 600;

    const svg = d3.select("svg")
        .attr("width", width)
        .attr("height", height);

    const settingForm = d3.select("#setting");
    const animateButton = d3.select("#animateButton");
    const clearButton = d3.select("#clearButton");

    animateButton.on("click", () => {
        runAnimation(settingForm.node());
    });

    clearButton.on("click", () => {
        d3.select("svg").selectAll("*").remove();
    });
});

const runAnimation = (dataForm) => {
    const svg = d3.select("svg");
    let pict = drawSmile(svg);

    const duration = +dataForm.duration.value || 6000;
    const startScaleX = +dataForm.scaleX.value;
    const startScaleY = +dataForm.scaleY.value;
    const endScaleX = +dataForm.endScaleX.value;
    const endScaleY = +dataForm.endScaleY.value;
    const startAngle = +dataForm.rotateAngle.value;
    const endAngle = +dataForm.endRotateAngle.value;

    let path = drawPath();

    const startPoint = path.node().getPointAtLength(0);

    pict.attr("transform",
        `translate(${startPoint.x},${startPoint.y}) scale(${startScaleX},${startScaleY}) rotate(${startAngle})`
    )
    .transition()
    .duration(duration)
    .ease(d3.easeLinear)
    .attrTween("transform", translateAlong(
        path.node(),
        startScaleX, startScaleY,
        endScaleX, endScaleY,
        startAngle, endAngle
    ));
};