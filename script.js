let users = JSON.parse(localStorage.getItem("users")) || [];
let editId = null;

const form = document.getElementById("form");
const table = document.getElementById("table");
const search = document.getElementById("search");
const count = document.getElementById("count");

function showToast(msg) {
    document.getElementById("toastMsg").innerText = msg;
    const toast = new bootstrap.Toast(document.getElementById("toast"));
    toast.show();
}

function save() {
    localStorage.setItem("users", JSON.stringify(users));
}

function render(list = users) {

    table.innerHTML = "";
    count.innerText = list.length;

    const empty = document.getElementById("empty");

    if (list.length === 0) {
        empty.style.display = "block";
        return;
    }

    empty.style.display = "none";

    list.forEach(u => {

        table.innerHTML += `
            <tr>
                <td>${u.name}</td>
                <td>${u.age}</td>
                <td>${u.email}</td>
                <td>
                    <button onclick="editUser(${u.id})" class="btn btn-warning btn-sm">تعديل</button>
                    <button onclick="deleteUser(${u.id})" class="btn btn-danger btn-sm">حذف</button>
                </td>
            </tr>
        `;
    });
}

form.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value;
    const email = document.getElementById("email").value.trim();

    if (name.length < 3 || age < 1 || age > 120 || !email.includes("@")) {
        showToast("تحقق من البيانات");
        return;
    }

    if (editId) {

        users = users.map(u =>
            u.id === editId ? { id: editId, name, age, email } : u
        );

        editId = null;
        document.getElementById("formTitle").innerText = "إضافة مستخدم";

        showToast("تم التعديل");

    } else {

        users.push({
            id: Date.now(),
            name,
            age,
            email
        });

        showToast("تمت الإضافة");
    }

    form.reset();
    save();
    render();
});

function editUser(id) {

    const user = users.find(u => u.id === id);

    document.getElementById("name").value = user.name;
    document.getElementById("age").value = user.age;
    document.getElementById("email").value = user.email;

    editId = id;

    document.getElementById("formTitle").innerText = "تعديل مستخدم";
}

function deleteUser(id) {

    if (!confirm("هل أنت متأكد من الحذف؟")) return;

    users = users.filter(u => u.id !== id);

    save();
    render();

    showToast("تم الحذف");
}

search.addEventListener("input", e => {

    const val = e.target.value.toLowerCase();

    const filtered = users.filter(u =>
        u.name.toLowerCase().includes(val) ||
        u.email.toLowerCase().includes(val)
    );

    render(filtered);
});

render();