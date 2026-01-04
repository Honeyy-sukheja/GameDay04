const searchBox = document.getElementById("searchBox");
const table = document.getElementById("Table");
const tbody = table.tBodies[0];

window.onload = () => searchBox.focus();

searchBox.addEventListener("input", () => {
    const text = searchBox.value.toLowerCase().trim();
    const rows = tbody.rows;

    for (let row of rows) {
        const name = row.cells[0].innerText.toLowerCase();
        row.style.display = name.includes(text) ? "" : "none";
    }
});

searchBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        const text = searchBox.value.toLowerCase().trim();
        const rows = tbody.rows;

        for (let row of rows) {
            const name = row.cells[0].innerText.toLowerCase();
            row.style.display = name === text ? "" : "none";
        }
    }
});

function sortByScore() {
    const rows = Array.from(tbody.rows);

    rows.sort((a, b) => {
        const scoreA = Number(a.cells[1].innerText);
        const scoreB = Number(b.cells[1].innerText);

        if (scoreB !== scoreA) return scoreB - scoreA;

        const nameA = a.cells[0].innerText.toLowerCase();
        const nameB = b.cells[0].innerText.toLowerCase();
        return nameA.localeCompare(nameB);
    });

    rows.forEach(row => tbody.appendChild(row));
}