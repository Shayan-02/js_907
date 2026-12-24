alert("rock\npaper\nscissors");
let user1 = prompt("enter your choice");
let user2 = prompt("enter your choice");

if (user1 == "rock" || user1 == "paper" || user1 == "scissors") {
    if (user2 == "rock" || user2 == "paper" || user2 == "scissors") {
        if (user1 == user2)
            alert(`user1 : ${user1}\nuser2 : ${user2}\ngame drawed`);
        else if (user1 == "rock") {
            if (user2 == "paper") {
                alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user2`);
            } else {
                alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user1`);
            }
        } else if (user1 == "paper") {
            if (user2 == "rock") {
                alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user1`);
            } else {
                alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user2`);
            }
        } else if (user1 == "scissors") {
            if (user2 == "rock") {
                alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user2`);
            } else {
                alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user1`);
            }
        }
    } else {
        alert("user2 enter valid choice");
    }
} else {
    alert("user1 enter valid choice");
}
