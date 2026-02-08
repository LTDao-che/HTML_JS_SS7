let playerName = ["Messi", "Ronaldo", "Sơn"];
let score = [30, 28, 1];
let choice;

function addPlayer(name, goal) {
    playerName.push(name);
    score.push(goal);
    console.log(`Đã thêm cầu thủ ${name}`);
}

function showSquad() {
    let stt = 1;
    for (let i = 0; i < playerName.length; i++) {
        console.log(`${stt} ${playerName[i]} - ${score[i]} bàn`);
        stt++;
    }
}

let getTotalGoals = function () {
                    let TotalGoals = 0;
                    for (let i = 0; i < score.length; i++) {
                        TotalGoals += score[i];
                    }
                    return TotalGoals;
                };

function findMostGoals(goalsArray) {
    let index = 0;
    let mostGoal = goalsArray[0];
    for (let i = 0; i < goalsArray.length; i++) {
        if (goalsArray[i] > mostGoal) {
            mostGoal = goalsArray[i];
            index = i;
        }
    }
    return index;
}

function soccerManagement() {
    do {
        choice = +prompt(`
        --- QUẢN LÝ ĐỘI BÓNG ---
        1. Nhập cầu thủ mới
        2. Xem danh sách đội hình
        3. Xem thành tích toàn đội
        4. Tìm Vua phá lưới
        0. Thoát
        `);
        switch (choice) {
            case 0:
                console.log(`Thoát thành công`);
                break;
            case 1:
                let inputPlayer = prompt("Nhập tên cầu thủ");
                let inputScore = +prompt("Nhập số bàn thắng");
                addPlayer(inputPlayer, inputScore);
                break;
            case 2:
                showSquad();
                break;
            case 3:
                console.log(`Tổng số bàn thắng của cả đội là: ${getTotalGoals()} bàn`);
                break;
            case 4:
                console.log(`${playerName[findMostGoals(score)]} hiện tại ghi được: ${score[findMostGoals(score)]} bàn`);
                break;
            default:
                alert("Lựa chọn không hợp lệ, vui lòng thử lại!");
        }
    } while (choice);
}
soccerManagement();