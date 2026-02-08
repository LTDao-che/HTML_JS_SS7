let players = [
  "P001-Nguyễn Văn A-Thủ môn",
  "P002-Trần Thị B-Hậu vệ",
  "P003-Lê Văn C-Hậu vệ",
  "P004-Phạm Văn D-Tiền vệ",
  "P005-Hoàng Thị E-Tiền đạo",
  "P006-Vũ Minh F-Tiền đạo",
  "P007-Đặng Văn G-Thủ môn",
];
function getAllPositions() {
  let positions = [];

  for (let p of players) {
    let position = p.split("-")[2];

    if (!positions.includes(position)) {
      positions.push(position);
    }
  }

  return positions;
}
function findPlayersWithLongestName() {
  let longestName = "";

  for (let p of players) {
    let name = p.split("-")[1];

    if (name.length > longestName.length) {
      longestName = name;
    }
  }

  return longestName;
}
function countPlayersStartingWithLetter(letter) {
  let count = 0;
  let targetLetter = letter.toLowerCase();

  for (let p of players) {
    let name = p.split("-")[1].toLowerCase();

    if (name.startsWith(targetLetter)) {
      count++;
    }
  }

  return count;
}
console.log("Các vị trí trong đội:");
console.log(getAllPositions());

console.log("Cầu thủ có tên dài nhất:");
console.log(findPlayersWithLongestName());

console.log("Số cầu thủ có tên bắt đầu bằng chữ 'H':");
console.log(countPlayersStartingWithLetter("H"));
