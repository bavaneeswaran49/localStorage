function checkvalues(event) {
    event.preventDefault();
    let log = document.getElementById("log").value;
    let log1 = document.getElementById("log1").value;
    let para = document.getElementById("para");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const findstudent = users.find(user => user.email1 === log && user.newpassword === log1);
    if (findstudent) {
        let username = findstudent.name;
        role = findstudent.role.toLowerCase();
        if (role === "admin") {
            setTimeout(() => {
                window.location.href = "./admin.html";
            }, 1000)

        }
        else if (role === "staff") {
            setTimeout(() => {
                window.location.href = "./staff.html";

            }, 1000)

        }
        else if (role === "student") {
            setTimeout(() => {
                window.location.href = "./student.html";

            }, 1000);

        }
            window.alert(`Welcome to Alpha Community${username}, ${role}`);

    } else {

        async function fetch() {
            para.innerHTML = "Fetching for Data...";
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    reject(" Data has been missmatched <br>please Re-register");
                }, 2000);
            });
        }

        async function handleFetch() {
            try {
                let result = await fetch();
                para.innerHTML = result;
            } catch (error) {
                para.innerHTML = error;
            }
        }

        handleFetch();
    }
};