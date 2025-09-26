document.addEventListener("DOMContentLoaded", function () {
    const list = document.querySelector("#movie-list ul");
    const addMovieForm = document.forms["add-movie"];

    
    list.addEventListener("click", function (e) {
        const target = e.target;

        // Delete button
        if (target.classList.contains("delete")) {
            const li = target.closest("li");
            li.remove();
            return;
        }

        // Edit icon
        if (target.classList.contains("edit") || target.closest(".edit")) {
            const editSpan = target.classList.contains("edit")
                ? target
                : target.closest(".edit");

            const li = editSpan.closest("li");
            const nameSpan = li.querySelector(".name");

            const currentName = nameSpan.textContent.trim();
            const newName = prompt("Edit movie name:", currentName);

            if (newName && newName.trim() !== "") {
                nameSpan.textContent = newName.trim();
            }
        }
    });

    
    // Add new movie
    addMovieForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const value = addMovieForm.querySelector('input[type="text"]').value.trim();
        if (!value) {
            alert("Please enter a movie name!");
            return;
        }

        // Build the new <li>
        const li = document.createElement("li");
        const movieName = document.createElement("span");
        const actions = document.createElement("span");
        const editBtn = document.createElement("span");
        const deleteBtn = document.createElement("span");

        movieName.textContent = value;
        editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';
        deleteBtn.textContent = "Delete";

        movieName.classList.add("name");
        actions.classList.add("actions");
        editBtn.classList.add("edit");
        deleteBtn.classList.add("delete");

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);
        li.appendChild(movieName);
        li.appendChild(actions);
        list.appendChild(li);

        addMovieForm.reset();
    });
});   
