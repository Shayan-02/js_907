const game_rounds = +prompt("enter game rounds")
let valid = ["rock", "paper", "scissors"];

let user1_wins = 0;
let user2_wins = 0;

for (let i = game_rounds; i > 0 ; i--){
    alert(`round ${game_rounds - i + 1}`)
    let user1 = prompt("enter your choice");
    let user2 = prompt("enter your choice");
    
    if (valid.includes(user1)) {
        if (valid.includes(user2)) {
            if (user1 == user2)
                alert(`user1 : ${user1}\nuser2 : ${user2}\ngame drawed`);
            else if (
                (user1 == valid[0] && user2 == valid[1]) ||
                (user1 == valid[1] && user2 == valid[2]) ||
                (user1 == valid[2] && user2 == valid[0])
            ) {
                alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user2`);
                user2_wins++;
            }
            else {
                alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user1`);
                user1_wins++;
            }
        } else alert("user2 enter valid choice");
    } else alert("user1 enter valid choice");
}

alert(`user1 : ${user1_wins} rounds\nuser2 : ${user2_wins} rounds\ndrawed rounds : ${game_rounds - (user1_wins + user2_wins)} rounds`)

if (user1_wins > user2_wins) alert("user1 wins the game")
else if (user1_wins < user2_wins) alert("user2 wins the game")
else alert("game drawed")