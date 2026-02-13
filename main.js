const centerX = getWidth() / 2;
const centerY = getHeight() / 2;

let order = [0, 26, 3, 35, 12, 28, 7, 29, 18, 22, 9, 31, 14, 20, 1, 33, 16, 24, 5, 10, 23, 8, 30, 11, 36, 13, 27, 6, 34, 17, 25, 2, 21, 4, 19, 15, 32];
let wheel;
let table;
let ball;
let rotation;
let grid;
let total = 0;
let txt = new Text(0, "40pt Arial");
let locked = false;
let bet;
let betAmt;
let betPay;
let betName;
let money = 1000;
let repeatBet = new Rectangle(100, 36);
let repeatBetTxt = new Text("repeat bet", "13pt Arial");
let moneycount = new Text("$" + money, "25pt Arial");
let betText = new Text("Bet: ", "20pt Arial");
let betAmtText = new Text("Bet $: ", "20pt Arial");

let wheelImg = "https://codehs.com/uploads/1bd2817364f20a7f9970eea34d3cebc6";

function main() {
    setSize(400, 600);
    bg();
    initWheel();
    initTable();
    initBall();
    initStats();
    initRepeat();
    mouseClickMethod(mouseClick);
}

function mouseClick(e) {
    let x = e.getX();
    let y = e.getY();
    let obj = getElementAt(x, y);
    if (!locked) {
        if (x >= (centerX - 156) && x <= (centerX + 156) && y >= (centerY + 90) && y <= (centerY + 210)) {
            let colIndex = (Math.floor((x - (centerX - 156)) / 25.5));
            let rowIndex = (Math.floor((y - (centerY + 90)) / 40));
            betPay = 35;
            betName = grid.get(rowIndex, colIndex)
            bet = [grid.get(rowIndex, colIndex)];
        } else if (x >= (centerX - 156) && x <= (centerX + 156) && y >= (centerY + 210) && y <= (centerY + 250)) {
            let twelve = (Math.floor((x - (centerX - 156)) / 100));
            if (twelve == 0) {
                bet = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
                betName = "1st 12";
            } else if (twelve == 1) {
                betName = "2nd 12";
                bet = [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24];
            } else {
                betName = "3rd 12";
                bet = [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36];
            }
            betPay = 2;
        } else if (y >= (centerY + 250) && y <= (centerY + 280)) {
            betPay = 1;
            if (x >= (centerX - 156) && x <= (centerX - 104)) {
                betName = "low";
                bet = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
            } else if (x >= (centerX - 102) && x <= (centerX - 52)) {
                betName = "even";
                bet = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36];
            } else if (x >= (centerX - 50) && x <= (centerX)) {
                betName = "red";
                bet = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36];
            } else if (x >= (centerX + 2) && x <= (centerX + 54)) {
                betName = "black";
                bet = [2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31, 33, 35];
            } else if (x >= (centerX + 56) && x <= (centerX + 104)) {
                betName = "odd";
                bet = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35];
            } else if (x >= (centerX + 106) && x <= (centerX + 156)) {
                betName = "high";
                bet = [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36];
            } 
        } else if (x >= (centerX - 186) && x <= (centerX - 157) && y >= (centerY + 90) && y <= (centerY + 210)) {
            betPay = 35;
            bet = [0];
            betName = "0";
        } else if (obj == repeatBet || obj == repeatBetTxt) {
            if (betAmt > money) {
                console.log("cant afford that bet slime");
            } else if (money > 0) {
                if (money == 0 || betAmt > money) {
                    console.log("cant afford that bet slime");
                } else if (money > 0) {
                    if (betAmt != -1) {
                        locked = true;
                        remove(txt);
                        wheel.setRotation(270);
                        rotation = (360/37) * Randomizer.nextInt(37, 74);
                        total = 0;
                        if (betAmt == "all in") {
                            betAmtText.setText("Bet $: all in");
                        } else {
                            betAmtText.setText("Bet $: " + betAmt);
                            money -= betAmt;
                        }
                        moneycount.setText("$" + money);
                        moneycount.setPosition(centerX - (moneycount.getWidth() / 2) + 1, centerY + 75);
                        betText.setText("Bet: " + betName);
                        setTimer(spin, 1);
                    }
                }
            return;
            }
        }
        if (money == 0) {
            console.log("broke");
            return;
        }
        betAmt = readLine("how much do you want to bet (-1 to cancel, \"all in\" to go all in) ");
        if (money == 0 || betAmt > money) {
            console.log("cant afford that bet slime");
        } else if (money > 0) {
            if (betAmt != -1) {
                locked = true;
                remove(txt);
                wheel.setRotation(270);
                rotation = (360/37) * Randomizer.nextInt(37, 74);
                total = 0;
                if (betAmt == "all in") {
                    betAmtText.setText("Bet $: all in");
                } else {
                    betAmtText.setText("Bet $: " + betAmt);
                    money -= betAmt;
                }
                moneycount.setText("$" + money);
                moneycount.setPosition(centerX - (moneycount.getWidth() / 2) + 1, centerY + 75);
                betText.setText("Bet: " + betName);
                setTimer(spin, 1);
            }
        } else {
            console.log("not enough money brokie");
        }
        clear();
    }
}

function spin() {
    if (betAmt == "all in") {
        moneycount.setText("$0");
        moneycount.setPosition(centerX - (moneycount.getWidth() / 2) + 1, centerY + 75);
    }
    wheel.rotate(rotation / 100);
    total = total + (rotation / 100);
    rotation--;
    if (rotation <= 0) {
        stopTimer(spin);
        let num = order[Math.round((total / (360/37)) % 37)];
        display(num);
        locked = false;
        if (bet.indexOf(num) !== -1) {
            if (betAmt == "all in") {
                money += money * betPay;
            } else {
               money += (betAmt * (betPay + 1)); 
            }
        } else if (betAmt == "all in") {
            money -= money;
        }
        moneycount.setText("$" + money);
        moneycount.setPosition(centerX - (moneycount.getWidth() / 2) + 1, centerY + 75);
        add(repeatBet);
        add(repeatBetTxt);
        if (betAmt > money || money == 0) {
            remove(repeatBet);
            remove(repeatBetTxt);
        }
    }
}

function display(num) {
    txt.setText(num);
    let width = txt.getWidth();
    let height = txt.getHeight();
    txt.setPosition(centerX - (width / 2) - 2.5, centerY - 67.5);
    txt.setColor("white");
    add(txt);
}

function bg() {
    let bg = new Rectangle(getWidth(), getHeight());
    bg.setColor("#3A3B3C");
    add(bg);
}

function initWheel(){
    let mid = new Circle(125);
    mid.setPosition(centerX, 155);
    mid.setColor("brown");
    add(mid);
    wheel = new WebImage(wheelImg);
    wheel.setSize(300, 300);
    wheel.setPosition(centerX - 150, 5);
    wheel.setRotation(270)
    add(wheel);
}

function initTable() {
    grid = new Grid(3, 12);
    grid.initFromArray([[3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36], [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35], [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34]]);
    table = new Rectangle(312, 200);
    table.setPosition(centerX - 156, centerY + 90);
    table.setColor("white");
    add(table);
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 12; col++) {
            let rect = new Rectangle(22, 36);
            if (row == 0) {
                if (col == 0 || col == 2 || col == 3 || col == 5 || col == 6 || col == 8 || col == 9 || col == 11) {
                    rect.setColor("red");
                } else {
                    rect.setColor("black");
                }
            } else if (row == 1) {
                if (col == 1 || col == 4 || col == 7 || col == 10) {
                    rect.setColor("red");
                } else {
                    rect.setColor("black");
                }
            } else {
                if (col == 0 || col == 2 || col == 5 || col == 6 || col == 8 || col == 11) {
                    rect.setColor("red");
                } else {
                    rect.setColor("black");
                }
            }
            rect.setPosition(centerX - 154 + (col * 26), centerY + 92 + (row * 40));
            add(rect);
            let text = new Text(grid.get(row, col), "10pt Arial");
            text.setColor("white");
            text.setPosition(centerX - 149.5 + (col * 25.75), centerY + 116 + (row * 40));
            text.setRotation(270);
            add(text);
        }
        let twelves = new Rectangle(100, 36)
        twelves.setPosition(centerX - 154 + (row * 104), centerY + 212);
        twelves.setColor("black");
        add(twelves);
        let text = new Text("1st 12", "10pt Arial");
        text.setColor("white");
        text.setPosition(centerX - 122.5 + (row * 104), centerY + 235);
        if (row == 1) {
            text.setText("2nd 12");
        } else if (row == 2) {
            text.setText("3rd 12");
        }
        add(text);
    }
    let firsthalf = new Rectangle(48, 36)
    firsthalf.setPosition(centerX - 154, centerY + 252);
    firsthalf.setColor("black");
    let fhtext = new Text("1-18", "10pt Arial");
    fhtext.setColor("white");
    fhtext.setPosition(centerX - 142.5, centerY + 275);
    add(firsthalf);
    add(fhtext);
    let even = new Rectangle(48, 36)
    even.setPosition(centerX - 102, centerY + 252);
    even.setColor("black");
    let eventext = new Text("even", "10pt Arial");
    eventext.setColor("white");
    eventext.setPosition(centerX - 92.5, centerY + 275);
    add(even);
    add(eventext);
    let red = new Rectangle(48, 36)
    red.setPosition(centerX - 50, centerY + 252);
    red.setColor("red");
    add(red);
    let black = new Rectangle(48, 36)
    black.setPosition(centerX + 2, centerY + 252);
    add(black);
    let odd = new Rectangle(48, 36)
    odd.setPosition(centerX + 54, centerY + 252);
    odd.setColor("black");
    let oddtext = new Text("odd", "10pt Arial");
    oddtext.setColor("white");
    oddtext.setPosition(centerX + 68, centerY + 275);
    add(odd);
    add(oddtext);
    let secondhalf = new Rectangle(48, 36)
    secondhalf.setPosition(centerX + 106, centerY + 252);
    secondhalf.setColor("black");
    let shtext = new Text("19-36", "10pt Arial");
    shtext.setColor("white");
    shtext.setPosition(centerX + 114, centerY + 275);
    add(secondhalf);
    add(shtext);
    let zero = new Rectangle(29, 120);
    zero.setPosition(centerX - 186, centerY + 90);
    zero.setColor("green");
    let zerotext = new Text("0", "10pt Arial");
    zerotext.setColor("white");
    zerotext.setPosition(centerX - 174.5, centerY + 155);
    add(zero);
    add(zerotext);
}

function initBall() {
    ball = new Circle(5);
    ball.setPosition(centerX, 62.5);
    ball.setColor("white");
    add(ball);
}

function initStats() {
    moneycount.setPosition(centerX - (moneycount.getWidth() / 2) + 1, centerY + 75);
    moneycount.setColor("white");
    add(moneycount);
    betText.setPosition(centerX - 175, centerY + 335);
    betText.setColor("white");
    add(betText);
    betAmtText.setPosition(centerX, centerY + 335);
    betAmtText.setColor("white");
    add(betAmtText);
}

function initRepeat() {
    repeatBet.setPosition(centerX + 80, centerY + 45);
    repeatBet.setColor("#8B0000");
    repeatBetTxt.setColor("white");
    repeatBetTxt.setPosition(centerX + 90, centerY + 67.5);
}

main();
