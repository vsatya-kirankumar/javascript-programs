/*
Given an m x n grid of characters board and a string word, return true if word exists in the grid.

The word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may not be used more than once. 
*/

function exists(board, word) {
  console.log(board.length);
  board.map(item => console.log(item));
}

exists(["A","B","C","E"],["S","F","C","S"],["A","D","E","E"],123);

console.log("first");
setImmediate(() => {
    console.log("second");
});
console.log("third");