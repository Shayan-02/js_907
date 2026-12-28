const p1 = document.getElementById("paragraph");

const btn = document.querySelector(".show");

function showParagraph(){
    // p1.innerHTML = "<p style='color: red; font-weight : bold;'>you hacked</p>";
        // p1.textContent =
        //     "<p style='color: red; font-weight : bold;'>you hacked</p>";
        p1.textContent = "سلام چطوری";
        // p1.style.color = "#58d475";
        // p1.style.fontWeight = "bold";
        // p1.style.fontSize = "2rem";
        p1.style.cssText = `
        color : red;
        font-weight : bold;
        font-size : 2rem;
        `
}

btn.addEventListener("click", showParagraph)