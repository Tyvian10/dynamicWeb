const grid = document.getElementById('grid')

for (let index = 0; index < 25; index++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    grid.appendChild(cell);
}