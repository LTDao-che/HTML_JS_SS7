let players = [];

let n = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

const positionMap = {
  1: "Thủ môn",
  2: "Hậu vệ",
  3: "Tiền vệ",
  4: "Tiền đạo",
};

for (let i = 0; i < n; i++) {
  console.log(`Nhập cầu thủ ${i + 1}:`);

  let playerId;
  let isUnique;

  do {
    playerId = prompt("Nhập mã cầu thủ:");
    isUnique = true;

    for (let p of players) {
      let existingId = p.split("-")[0];
      if (existingId === playerId) {
        isUnique = false;
        alert("Mã cầu thủ đã tồn tại, vui lòng nhập lại!");
        break;
      }
    }
  } while (!isUnique);

  let playerName;
  do {
    playerName = prompt("Nhập tên cầu thủ:");
  } while (!playerName);

  let positionChoice;
  do {
    positionChoice = Number(
      prompt("Vị trí (1: Thủ môn  2: Hậu vệ  3: Tiền vệ  4: Tiền đạo):")
    );
  } while (!positionMap[positionChoice]);

  let playerInfo = `${playerId}-${playerName}-${positionMap[positionChoice]}`;
  players.push(playerInfo);
}

function printTeamRoster() {
  console.log(`\nĐội bóng hiện tại (${players.length} cầu thủ):`);
  for (let i = 0; i < players.length; i++) {
    let parts = players[i].split("-");
    console.log(
      `${i + 1}. Mã: ${parts[0]} | Tên: ${parts[1]} | Vị trí: ${parts[2]}`
    );
  }
}

function pushPlayer(name, position) {
  let newId = "P" + String(players.length + 1).padStart(3, "0");
  let playerInfo = `${newId}-${name}-${position}`;
  players.push(playerInfo);
}

printTeamRoster();
