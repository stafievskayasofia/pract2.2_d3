// создаем изображение смайлик
// рисуем его относительно точки (0, 0)
function drawSmile(svg) {
    let flower = svg.append("g")
        .style("stroke", "green")
        .style("stroke-width", 2)
        .style("fill", "pink");

    // стебель
    flower.append("line")
        .attr("x1", 0)
        .attr("y1", 0)
        .attr("x2", 0)
        .attr("y2", 80)
        .style("stroke", "#3B6D11")
        .style("stroke-width", 4);

    // лепестки
    [0, 60, 120, 180, 240, 300].forEach(angle => {
        flower.append("ellipse")
            .attr("cx", 0)
            .attr("cy", -25)
            .attr("rx", 10)
            .attr("ry", 20)
            .attr("transform", `rotate(${angle})`);
    });

    // серединка
    flower.append("circle")
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 12)
        .style("fill", "#EF9F27");

    return flower;
}   