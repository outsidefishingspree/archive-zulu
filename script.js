// ================= ELEMENTS =================

const closedView = document.getElementById("closedView");
const openView = document.getElementById("openView");

const folderClosed = document.getElementById("folderClosed");

const papers = document.querySelectorAll(".paper");

// ================= OPEN FOLDER =================

folderClosed.addEventListener("click", () => {

    // hide closed folder
    closedView.style.display = "none";

    // show open folder scene
    openView.style.display = "block";
});

// ================= PAPER STACK SYSTEM =================

// controls order of papers
let order = [0, 1, 2];

// render positions
function renderStack() {

    papers.forEach((paper, i) => {

        const pos = order.indexOf(i);

        // LEFT
        if (pos === 0) {
            paper.style.transform =
                "translateX(-20px) rotate(-3deg)";
            paper.style.zIndex = 3;
        }

        // CENTER
        if (pos === 1) {
            paper.style.transform =
                "rotate(2deg)";
            paper.style.zIndex = 2;
        }

        // RIGHT
        if (pos === 2) {
            paper.style.transform =
                "translateX(20px) rotate(-1deg)";
            paper.style.zIndex = 1;
        }
    });
}

// click papers
papers.forEach((paper, i) => {

    paper.addEventListener("click", () => {

        const pos = order.indexOf(i);

        // LEFT → move to right
        if (pos === 0) {
            order.push(order.shift());
        }

        // RIGHT → move to left
        else if (pos === 2) {
            order.unshift(order.pop());
        }

        renderStack();
    });
});

// initial render
renderStack();

let zoomMode = false;

const zoomTool = document.getElementById("zoomTool");

zoomTool.onclick = () => {
    zoomMode = !zoomMode;

    zoomTool.style.background = zoomMode
        ? "rgba(255,255,255,0.25)"
        : "rgba(255,255,255,0.08)";
};

// enable zoom on papers
papers.forEach((paper) => {

    paper.addEventListener("click", () => {

        if (!zoomMode) return;

        // remove zoom from all
        papers.forEach(p => p.classList.remove("zoomed"));

        // zoom clicked paper
        paper.classList.add("zoomed");
    });
});