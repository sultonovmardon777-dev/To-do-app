const addToDo = () => {
  let toDo = document.querySelector(".to-do").value;
  let ulList = document.querySelector(".to-do-list"),
    listItem = document.createElement("li");

  if (toDo.length < 3) {
    alert("Please enter something to do !!!");
  } else {
    listItem.innerHTML =
      toDo +
      `<span onclick="edit(this.parentElement)" class="edit"> o'zgartirish </span> 
      <span onclick="complete(this.parentElement)" class="delete"> Bajarildi </span> `;
    ulList.appendChild(listItem);
    document.querySelector(".to-do").value = "";
  }
};
const complete = (el) => {
  el.style.textDecoration = "line-through";
};

const edit = (el) => {
  let pr = prompt("o'zgartiriladigan yangi ishni yozing !!!");
  while (pr < 3) {
    alert("Maydon bo'sh bo'lishi mumkin emas!!!");
    pr = prompt("o'zgartiriladigan yangi ishni yozing !!!");
  }
  el.innerHTML =
    pr +
    `<span onclick="edit(this.parentElement)" class="edit"> o'zgartirish </span> 
      <span onclick="complete(this.parentElement)" class="delete"> Bajarildi </span> `;
  el.style.textDecoration = "none";   
};
