let button = document.getElementById("fetchBtn");
let output = document.getElementById("output");
let message = document.getElementById("message");

/* STEP 4: BUTTON CLICK */
button.addEventListener("click", fetchUsers);

/* STEP 5: FETCH API DATA */
function fetchUsers() {

    output.innerHTML = "";
    message.innerText = "Loading...";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => response.json())
        .then(data => {

            message.innerText = "";

            data.forEach(user => {

                let div = document.createElement("div");
                div.classList.add("user");

                div.innerHTML = `
                    <h3>${user.name}</h3>
                    <p>Email: ${user.email}</p>
                    <p>City: ${user.address.city}</p>
                `;

                output.appendChild(div);
            });

        })
        .catch(error => {
            message.innerText = "Error fetching data!";
            console.log(error);
        });
}