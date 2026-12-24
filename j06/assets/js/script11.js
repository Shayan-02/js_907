let user1 = prompt("enter your choice");
let user2 = prompt("enter your choice");
let valid = ["rock", "paper", "scissors"];

for (let i = 0; i < valid.length; i++)
if (valid.includes(user1)) {
    if (valid.includes(user2)) {
        if (user1 == user2)
            alert(`user1 : ${user1}\nuser2 : ${user2}\ngame drawed`);
        else if (
            (user1 == valid[0] && user2 == valid[1]) ||
            (user1 == valid[1] && user2 == valid[2]) ||
            (user1 == valid[2] && user2 == valid[0])
        )
            alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user2`);
        else alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user1`);
    } else alert("user2 enter valid choice");
} else alert("user1 enter valid choice");
