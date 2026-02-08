let playerIds = [];
let playerPositions = [];

let n = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng ?"));

const positionMap = {
  1: "Thủ môn",
  2: "Hậu vệ",
  3: "Tiền vệ",
  4: "Tiền đạo"
};

for (let i = 0; i < n; i++) {
  console.log(`Nhập cầu thủ ${i + 1}:`);

  let playerId;
  let isUnique;

  do {
    playerId = prompt("Mã cầu thủ:");
    isUnique = true;

    for (let j = 0; j < playerIds.length; j++) {
      if (playerIds[j] === playerId) {
        isUnique = false;
        alert("Mã cầu thủ đã tồn tại, vui lòng nhập mã khác!");
        break;
      }
    }
  } while (!isUnique);

  let positionChoice;
  do {
    positionChoice = Number(
      prompt(
        "Vị trí (1: Thủ môn  2: Hậu vệ  3: Tiền vệ  4: Tiền đạo):"
      )
    );
  } while (!positionMap[positionChoice]);

  playerIds.push(playerId);
  playerPositions.push(positionMap[positionChoice]);
}

function printTeamRoster() {
  console.log(`\nĐội bóng hiện tại (${playerIds.length} cầu thủ):`);
  for (let i = 0; i < playerIds.length; i++) {
    console.log(`${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`);
  }
}

function findPlayersByPosition(position) {
  let indexes = [];
  for (let i = 0; i < playerPositions.length; i++) {
    if (playerPositions[i] === position) {
      indexes.push(i);
    }
  }
  return indexes;
}

let searchChoice = Number(
  prompt(
    "Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn , 2: Hậu vệ ,3: Tiền vệ, 4: Tiền đạo):"
  )
);

let searchPosition = positionMap[searchChoice];

printTeamRoster();

let resultIndexes = findPlayersByPosition(searchPosition);

console.log(`\nSố cầu thủ ở vị trí ${searchPosition}: ${resultIndexes.length}`);
console.log(
  `Các chỉ số cầu thủ ở vị trí ${searchPosition}: ${
    resultIndexes.length > 0 ? resultIndexes.join(", ") : "Không có"
  }`
);
