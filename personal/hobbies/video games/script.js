const scroller = document.getElementById("scroller");

scroller.querySelectorAll("img").forEach((image) => {
  image.draggable = false;
});

/* --- SOUNDS --- */
const sounds = {
  snap: new Audio("https://assets.codepen.io/2585/snap.mp3"),
  pop: new Audio("https://assets.codepen.io/2585/pop.m4a")
};

/* --- DRAG SCROLL --- */
let dragStartX = 0;
let dragStartScroll = 0;
let activePointerId = null;
let didDrag = false;

scroller.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch" || event.button !== 0) return;

  activePointerId = event.pointerId;
  dragStartX = event.clientX;
  dragStartScroll = scroller.scrollLeft;
  didDrag = false;

  scroller.classList.add("is-dragging");
  scroller.setPointerCapture(event.pointerId);
});

scroller.addEventListener("pointermove", (event) => {
  if (event.pointerId !== activePointerId) return;

  const distance = event.clientX - dragStartX;
  if (Math.abs(distance) > 4) didDrag = true;

  scroller.scrollLeft = dragStartScroll - distance;
});

const endDrag = (event) => {
  if (event.pointerId !== activePointerId) return;

  scroller.classList.remove("is-dragging");
  scroller.releasePointerCapture(event.pointerId);
  activePointerId = null;
};

scroller.addEventListener("pointerup", endDrag);
scroller.addEventListener("pointercancel", endDrag);

scroller.addEventListener("click", (event) => {
  if (!didDrag) return;

  event.preventDefault();
  event.stopPropagation();
});

/* --- CLICK SCROLL --- */
scroller.onclick = (event) => {
  if (didDrag) return;

  const item = event.target.closest(".scroll--content > li");

  if (item) {
    item.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start"
    });
  }
};

/* --- SNAP EVENTS --- */
scroller.onscrollsnapchanging = () => {
  navigator?.vibrate?.(50);
  sounds.pop.currentTime = 0;
  sounds.pop.play();
};

scroller.onscrollsnapchange = () => {
  sounds.snap.currentTime = 0;
  sounds.snap.play();
};