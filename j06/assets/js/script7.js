alert("rock\npaper\nscissors");
let user1 = prompt("enter your choice");
let user2 = prompt("enter your choice");

if (user1 == "rock" && user2 == "rock")
    alert(`user1 : ${user1}\nuser2 : ${user2}\ngame drawed`);
else if (user1 == "rock" && user2 == "paper")
    alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user2`);
else if (user1 == "rock" && user2 == "scissors")
    alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user1`);
else if (user1 == "paper" && user2 == "paper")
    alert(`user1 : ${user1}\nuser2 : ${user2}\ngame drawed`);
else if (user1 == "paper" && user2 == "rock")
    alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user1`);
else if (user1 == "paper" && user2 == "scissors")
    alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user2`);
else if (user1 == "scissors" && user2 == "scissors")
    alert(`user1 : ${user1}\nuser2 : ${user2}\ngame drawed`);
else if (user1 == "scissors" && user2 == "rock")
    alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user2`);
else if (user1 == "scissors" && user2 == "paper")
    alert(`user1 : ${user1}\nuser2 : ${user2}\nwinner : user1`);
