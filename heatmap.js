
function squareAt(position, edge, size) {
    return Math.floor((position - edge ) / size) ;
}

function countVisits(spots, grid) {
    for (const spot of spots){
        const column = squareAt( spot[0], -52.5 , 5 );
        const row = squareAt( spot[1] , -34, 5);
        grid[row][column] = grid[row][column] + 1 ;
    }
    return grid;

}