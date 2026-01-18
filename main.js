const dots = document.getElementsByClassName("dots");
const dotArray = [...Array(8).keys()];

for (let dot of dots) {
  dotArray.map((item, i) => {
    const dotRow = document.createElement("div");
    dotRow.className = "dot-row";
    dotArray.map((item, i) => {
      const dotEl = document.createElement("div");
      dotEl.className = "dot";
      dotRow.appendChild(dotEl);
    });
    dot.appendChild(dotRow);
  });
}
