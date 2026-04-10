function createHeartPath() {
    const svg = d3.select("svg");
    const width = +svg.attr("width");
    const height = +svg.attr("height");

    const cx = width / 2;
    const cy = height / 2;
    const scale = Math.min(width, height) / 45;

    let data = [];
    const steps = 300;
    for (let i = 0; i <= steps; i++) {
        const t = Math.PI + (i / steps) * 2 * Math.PI; 
        const rawX = 16 * Math.pow(Math.sin(t), 3);
        const rawY = -13 * Math.cos(t) + 5 * Math.cos(2 * t) + 2 * Math.cos(3 * t) + Math.cos(4 * t);
        data.push({
            x: cx + (-rawX) * scale,
            y: cy + (-rawY) * scale
        });
    }
    return data;
}

const drawPath = () => {
    const dataPoints = createHeartPath();

    const line = d3.line()
        .x((d) => d.x)
        .y((d) => d.y);

    const svg = d3.select("svg");
    const path = svg.append("path")
        .attr("d", line(dataPoints))
        .attr("stroke", "none")
        .attr("fill", "none");

    return path;
};

function translateAlong(path, startScaleX, startScaleY, endScaleX, endScaleY, startAngle, endAngle) {
    const length = path.getTotalLength();
    return function() {
        return function(t) {
            const {x, y} = path.getPointAtLength(t * length);
            
            const sx = startScaleX + (endScaleX - startScaleX) * t;
            const sy = startScaleY + (endScaleY - startScaleY) * t;
            const angle = startAngle + (endAngle - startAngle) * t;
            return `translate(${x},${y}) scale(${sx},${sy}) rotate(${angle})`;
        };
    };
}