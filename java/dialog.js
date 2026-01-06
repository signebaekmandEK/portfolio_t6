const openWebBtn = document.querySelector("#openDialog1");
const openUxuiBtn = document.querySelector("#openDialog2");
const openJavaBtn = document.querySelector("#openDialog3");
const openIndholdBtn = document.querySelector("#openDialog4");

const closeWebBtn = document.querySelector("#closeDialog1");
const closeUxuiBtn = document.querySelector("#closeDialog2");
const closeJavaBtn = document.querySelector("#closeDialog3");
const closeIndholdBtn = document.querySelector("#closeDialog4");

/* Åbn */
openWebBtn.addEventListener("click", openWebModal);
openUxuiBtn.addEventListener("click", openUxuiModal);
openJavaBtn.addEventListener("click", openJavaModal);
openIndholdBtn.addEventListener("click", openIndholdModal);

/* Luk */
closeWebBtn.addEventListener("click", closeWebModal);
closeUxuiBtn.addEventListener("click", closeUxuiModal);
closeJavaBtn.addEventListener("click", closeJavaModal);
closeIndholdBtn.addEventListener("click", closeIndholdModal);

/******** webDialog********/
function openWebModal() {
  document.querySelector("#webDialog").showModal();
}
function closeWebModal() {
  document.querySelector("#webDialog").close();
}

/******* uxuiDialog */
function openUxuiModal() {
  document.querySelector("#uxuiDialog").showModal();
}

function closeUxuiModal() {
  document.querySelector("#uxuiDialog").close();
}

/*** javaDialog ***/

function openJavaModal() {
  document.querySelector("#javaDialog").showModal();
}

function closeJavaModal() {
  document.querySelector("#javaDialog").close();
}

/*** IndholdDialog ***/

function openIndholdModal() {
  document.querySelector("#indholdDialog").showModal();
}

function closeIndholdModal() {
  document.querySelector("#indholdDialog").close();
}

/*
document.querySelector(".container-1").onclick = () => {
  window.location.href = "index.html";
};
*/
