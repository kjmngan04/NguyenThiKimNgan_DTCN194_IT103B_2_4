let categories = JSON.parse(localStorage.getItem("categories")) || [
  { id: 1, name: "Animals", desc: "Animal vocabulary" },
  { id: 2, name: "Food", desc: "Food vocabulary" },
  { id: 3, name: "School", desc: "School vocabulary" },
];

let currentPage = 1;
let itemsPerPage = 5;
let keyword = "";

const tbody = document.querySelector("tbody");
const searchInput = document.querySelector(".search");
const addBtn = document.querySelector(".add-btn");
function saveData() {
  localStorage.setItem("categories", JSON.stringify(categories));
}
function render() {
  let data = categories.filter(c =>
    c.name.toLowerCase().includes(keyword.toLowerCase())
  );

  let start = (currentPage - 1) * itemsPerPage;
  let end = start + itemsPerPage;

  let pageData = data.slice(start, end);

  tbody.innerHTML = "";

  pageData.forEach(c => {
    tbody.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td>${c.desc}</td>
        <td>
          <button class="edit" onclick="editCategory(${c.id})">Edit</button>
          <button class="delete" onclick="deleteCategory(${c.id})">Delete</button>
        </td>
      </tr>
    `;
  });

  renderPagination(data.length);
}
addBtn.addEventListener("click", () => {
  Swal.fire({
    title: "Edit Category",
    html: `
      <div class="body">
        <h2>Edit Category</h2>
    <hr>
    <form>
        <label class="name" style:"display:block;
    text-align:left;
    margin-bottom:5px;">Name
    </label>
        <input id="name" class="swal2-input" placeholder="Enter name">
        <br>
        <label class="description">Description</label>
        <textarea id="desc" class="swal2-textarea" placeholder="Enter description"></textarea>
    </form>
    </div>
    `,
    showCancelButton: true,
    confirmButtonText: "Save",
    cancelButtonText: "Cancel",

    preConfirm: () => {
      const name = document.getElementById("name").value.trim();
      const desc = document.getElementById("desc").value.trim();

      if (!name) {
        Swal.showValidationMessage("Name cannot be empty!");
        return;
      }

      return { name, desc };
    }
  }).then((result) => {
    if (result.isConfirmed) {
      const newCategory = {
        id: Date.now(),
        name: result.value.name,
        desc: result.value.desc
      };

      categories.push(newCategory);
      saveData();
      render();

      Swal.fire({
        title: "Success!",
        text: "Category added successfully",
        icon: "success"
      });
    }
  });
});
function deleteCategory(id) {
  Swal.fire({
    title: "Are you sure you want to delete?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {

      categories = categories.filter(c => c.id !== id);
      localStorage.setItem("categories", JSON.stringify(categories));

      Swal.fire({
        title: "Deleted!",
        text: "Category has been deleted.",
        icon: "success"
      });

      render();
    }
  });
}

function editCategory(id) {
  let category = categories.find(c => c.id === id);

  let newName = prompt("Edit name:", category.name);
  if (!newName) return;

  let newDesc = prompt("Edit description:", category.desc);

  category.name = newName;
  category.desc = newDesc;

  saveData();
  render();
}
searchInput.addEventListener("input", () => {
  keyword = searchInput.value;
  currentPage = 1;
  render();
});

function renderPagination(totalItems) {
  let totalPages = Math.ceil(totalItems / itemsPerPage);

  let old = document.querySelector(".pagination");
  if (old) old.remove();

  let div = document.createElement("div");
  div.classList.add("pagination");

  for (let i = 1; i <= totalPages; i++) {
    let btn = document.createElement("button");
    btn.innerText = i;

    if (i === currentPage) {
      btn.style.background = "blue";
      btn.style.color = "white";
    }

    btn.onclick = () => {
      currentPage = i;
      render();
    };

    div.appendChild(btn);
  }

  document.querySelector("main").appendChild(div);
}
render();

const logOutBtn = document.querySelector("#logout-btn")

logOutBtn.addEventListener("click",()=>{
    Swal.fire({
  title: "Are you sure you want to logout?",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes!"
}).then((result) => {
  if (result.isConfirmed){
Swal.fire({
    title: "Logout!",
    text: "",
    icon: "success",

  });
  localStorage.removeItem("currentUser");
 window.location.href="../login/login.html";
  }else{

  }

});

})