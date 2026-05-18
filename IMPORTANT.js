document.addEventListener("DOMContentLoaded", function () {

    if (localStorage.getItem("isAdmin") !== "true") {

        window.location.href = "admin-login.html";
        return;

    }

    const applications =
    JSON.parse(localStorage.getItem("applications")) || [];

    const table =
    document.getElementById("dataTable");

    if (applications.length === 0) {

        table.innerHTML = `

            <tr>

                <td colspan="6">

                    No applications submitted yet

                </td>

            </tr>

        `;

        return;

    }

    applications.forEach(user => {

        const row =
        document.createElement("tr");

        row.innerHTML = `

            <td>${user.firstName}</td>
            <td>${user.lastName}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.nationality}</td>
            <td>${user.submittedAt}</td>

        `;

        table.appendChild(row);

    });

});

function logout() {

    localStorage.removeItem("isAdmin");

    window.location.href =
    "admin-login.html";

}