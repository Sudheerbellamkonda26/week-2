// NAVIGATION
document.querySelectorAll(".navbtn").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll(".navbtn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");
  };
});

// CONTACT FORM
document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let message = document.getElementById("message");

  let valid = true;

  if(name.value.trim() === "") {
    document.getElementById("err-name").textContent = "Required";
    valid = false;
  }

  if(!email.value.includes("@")) {
    document.getElementById("err-email").textContent = "Invalid Email";
    valid = false;
  }

  if(message.value.trim() === "") {
    document.getElementById("err-message").textContent = "Required";
    valid = false;
  }

  if(valid) {
    document.getElementById("formMsg").textContent = "Form Submitted Successfully!";
  }
});

// TODO LIST
let todoList = [];
document.getElementById("addTodo").onclick = function(){
  let input = document.getElementById("todoInput");
  if(input.value.trim() !== "") {
    todoList.push(input.value);
    updateTodoList();
    input.value = "";
  }
};

function updateTodoList() {
  let ul = document.getElementById("todoList");
  ul.innerHTML = "";
  todoList.forEach((t, i) => {
    let li = document.createElement("li");
    li.textContent = t;
    ul.appendChild(li);
  });
}

// IMAGE GALLERY
document.getElementById("addImage").onclick = function(){
  let file = document.getElementById("imageFile").files[0];
  let title = document.getElementById("imageTitle").value;

  if(file){
    let reader = new FileReader();
    reader.onload = function(e){
      let container = document.getElementById("galleryGrid");

      let div = document.createElement("div");
      let img = document.createElement("img");

      img.src = e.target.result;
      img.alt = title;

      div.appendChild(img);
      container.appendChild(div);
    };
    reader.readAsDataURL(file);
  }
};
