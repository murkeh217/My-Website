const workspace = document.getElementById("workspace");

let activeNote = null;
let offsetX = 0;
let offsetY = 0;

// Dragging notes
workspace.addEventListener("pointerdown", e => {
  const note = e.target.closest(".focus-note");

  if (!note || e.target.tagName === "TEXTAREA") return;

  activeNote = note;

  offsetX = e.clientX - note.offsetLeft;
  offsetY = e.clientY - note.offsetTop;

  note.style.zIndex = 10;
  note.setPointerCapture(e.pointerId);
});

workspace.addEventListener("pointermove", e => {
  if (!activeNote) return;

  activeNote.style.left =
    (e.clientX - offsetX) + "px";

  activeNote.style.top =
    (e.clientY - offsetY) + "px";

  drawConnections();
});

workspace.addEventListener("pointerup", () => {
  if (activeNote) activeNote.style.zIndex = 2;
  activeNote = null;
});

workspace.addEventListener("pointercancel", () => {
  activeNote = null;
});

// Draw SVG connections
function drawConnections() {
  const notes = [...workspace.querySelectorAll(".focus-note")];

  const centers = notes.map(note => ({
    x: note.offsetLeft + note.offsetWidth / 2,
    y: note.offsetTop + note.offsetHeight / 2
  }));

  const lines = [
    ["line1", 0, 1],
    ["line2", 1, 2],
    ["line3", 0, 2]
  ];

  lines.forEach(([id, a, b]) => {
    const line = document.getElementById(id);

    if (!line || !centers[a] || !centers[b]) return;

    line.setAttribute("x1", centers[a].x);
    line.setAttribute("y1", centers[a].y);
    line.setAttribute("x2", centers[b].x);
    line.setAttribute("y2", centers[b].y);
  });
}

// Add new note
function addNote() {
  const note = document.createElement("article");

  note.className = "focus-note job";
  note.style.left = "400px";
  note.style.top = "400px";

  const heading = document.createElement("h2");
  heading.textContent = "📝 New Focus";

  const textarea = document.createElement("textarea");
  textarea.value = "Write your thoughts...";

  note.append(heading, textarea);
  workspace.appendChild(note);

  drawConnections();
}

// Save board
function saveBoard() {
  const data = [...workspace.querySelectorAll(".focus-note")]
    .map(note => ({
      title: note.querySelector("h2").innerText,
      text: note.querySelector("textarea").value,
      x: note.style.left,
      y: note.style.top,
      className: note.className
    }));

  localStorage.setItem("myFocusBoard", JSON.stringify(data));

  alert("Board saved!");
}

// Load saved board
function loadBoard() {
  const saved = localStorage.getItem("myFocusBoard");

  if (!saved) {
    drawConnections();
    return;
  }

  try {
    const data = JSON.parse(saved);

    workspace.querySelectorAll(".focus-note")
      .forEach(note => note.remove());

    data.forEach(item => {
      const note = document.createElement("article");

      note.className = item.className;
      note.style.left = item.x;
      note.style.top = item.y;

      const heading = document.createElement("h2");
      heading.textContent = item.title;

      const textarea = document.createElement("textarea");
      textarea.value = item.text;

      note.append(heading, textarea);
      workspace.appendChild(note);
    });

    drawConnections();
  } catch (error) {
    console.error("Unable to load saved board:", error);
    drawConnections();
  }
}

// Reset board
function resetBoard() {
  if (!confirm("Reset your board?")) return;

  localStorage.removeItem("myFocusBoard");
  location.reload();
}

// Button events
document.getElementById("addNote")
  .addEventListener("click", addNote);

document.getElementById("saveBoard")
  .addEventListener("click", saveBoard);

document.getElementById("resetBoard")
  .addEventListener("click", resetBoard);

// Initialize
loadBoard();

window.addEventListener("resize", drawConnections);