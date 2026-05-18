const form = document.getElementById("applicationForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const applicationData = {

            firstName:
            document.getElementById("firstName").value,

            lastName:
            document.getElementById("lastName").value,

            dob:
            document.getElementById("dob").value,

            gender:
            document.getElementById("gender").value,

            nationality:
            document.getElementById("nationality").value,

            email:
            document.getElementById("email").value,

            phone:
            document.getElementById("phone").value,

            address:
            document.getElementById("address").value,

            qualification:
            document.getElementById("qualification").value,

            school:
            document.getElementById("school").value,

            year:
            document.getElementById("year").value,

            motivation:
            document.getElementById("motivation").value,

            submittedAt:
            new Date().toLocaleString()

        };

        let applications =
        JSON.parse(localStorage.getItem("applications")) || [];

        applications.push(applicationData);

        localStorage.setItem(
            "applications",
            JSON.stringify(applications)
        );

        alert("Application Submitted Successfully!");

        form.reset();

    });

}