const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");


form.addEventListener("submit", function(event) { 
    event.preventDefault();
     const nilai = input.value.trim();

    if (nilai ===  "") {
        errorMessage.textContent = "Field tidak boleh kosong";
        input.classList.add("invalid");
        input.classList.remove("valid");
        return;
    }

    // Kalau valid
    errorMessage.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");

    // Buat elemen li baru
    const itemBaru = document.createElement("li");
    itemBaru.textContent = nilai;
    list.append(itemBaru);
 }) 