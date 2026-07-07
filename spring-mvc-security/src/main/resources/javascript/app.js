const API_URL = "http://localhost:8080/api/students";
const API_AUTH = "http://localhost:8080/api/auth";

//create a student
async function createStudent(studentData) {
    try{
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            credentials: "include",
            body: JSON.stringify(studentData),
        }); 

        if(response.ok){
            alert("Student created successfully!");
            resetForm();
            getAllStudents();
        }else {
            alert("Error adding student.");
        }

    } catch (error){
        console.error("Error creating student:", error);
    }
}

//event listener for login form submission
document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    if(!validateStudentForm()) {
        return;
    }

    const id = document.getElementById("studentId").value;
    const studentData = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        email: document.getElementById("email").value,
    };

    if(id) {
        updateStudent(id, studentData);
    } else {
        createStudent(studentData);
    }
});

//helper function to reset form state 
function resetForm() {
    document.getElementById("studentId").value = "";
    document.getElementById("studentForm").reset();

    const submitBtn = document.getElementById("submitBtn");
    submitBtn.textContent = "Add Student";
    submitBtn.style.backgroundColor = "#28a745";
}

function clearValidationStyles(){
    const fields = ["firstName", "lastName", "email"];
    fields.forEach(field => {
        const element = document.getElementById(field);
        const errorSpan = document.getElementById(`${field}Error`);
        if(element) element.classList.remove("invalid");
        if(errorSpan) errorSpan.textContent = "";
    });
}

async function loginUser(loginDto) {
    try {
        const response = await fetch(`${API_AUTH}/auth_login_session`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(loginDto),
            credentials: "include"
        });

        if (response.ok) {
            alert("Login successful!");
            window.location.href = "index.html";
        } else {
            alert("Invalid credentials.");
        }
    } catch (error) {
        console.error("Login error:", error);
    }
}

document.addEventListener("DOMContentLoaded", getAllStudents);

async function logoutUser() {
    try {
        await fetch(`${API_AUTH}/logout`, {
            method: "POST",
            credentials: "include"
        });

        document.getElementById("StudentTableBody").innerHTML = "";
        resetForm();
        alert("Log out successfully");

        try {
            await fetch(API_URL, {
                method: "GET",
                headers: {
                    "Authorization": "Basic " + btoa("invalid_user:wrong_password") 
                }
            });
        } catch (err) {
            console.log("Browser credentials cache cleared");
        }

        window.location.reload();
    } catch (e) {
        console.error("Logout error:", e);
    }
}

async function getAllStudents() {
        try {
           const response = await fetch(API_URL, {
            method: "GET",
            credentials: "include"
            });

            if(!response.ok) throw new Error("Network response was not ok");

            const students = await response.json();
            const tableBody = document.getElementById("StudentTableBody");
            tableBody.innerHTML = "";

            students.forEach(student => {
                const row =`
                <tr>
                    <td>${student.id}</td>
                    <td>${student.firstName}</td>
                    <td>${student.lastName}</td>
                    <td>${student.email}</td>
                    <td>
                        <button class="btn-edit" onclick="initializeStudentFormById(${student.id})">Edit</button>
                        <button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button>
                    </td>
                </tr>
                `;
                tableBody.innerHTML += row;
            });
        } catch(error){
            console.error("Error fetching students:", error);
            alert("Failed to fetch students. Is your Spring Boot backend running?.");
        }
    }

async function initializeStudentFormById(studentId) {
    try {
       const response = await fetch(`${API_URL}/${studentId}`, {
            method: "GET",
            credentials: "include"
        });

        
        if (!response.ok) throw new Error("Could not fetch student details");

        const student = await response.json();

        document.getElementById("studentId").value = student.id;
        document.getElementById("firstName").value = student.firstName;
        document.getElementById("lastName").value = student.lastName;
        document.getElementById("email").value = student.email;

        const submitBtn = document.getElementById("submitBtn");
        submitBtn.textContent = "Update";
        submitBtn.style.backgroundColor = "#007bff";
 
        clearValidationStyles();        
    } catch (error) {
        console.error("Error fetching student details:", error);
    }
}

async function updateStudent(studentId, studentData) {
    try {
        const response = await fetch(`${API_URL}/${studentId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify(studentData),
        });

        if(response.ok){
            alert("Student updated successfully!");
            resetForm();
            getAllStudents();
        } else {
            alert("Error updating student.");
        }
    } catch (error) {
        console.error("Error updating student:", error);
    }
}

async function deleteStudent(studentId) {
    if(confirm("Are you sure you want to delete this student?")) {
        try {
        const response = await fetch(`${API_URL}/${studentId}`, {
            method: "DELETE",
            credentials: "include"
        }); 

        if(response.ok){
            const message = await response.text();
            alert(message);
            getAllStudents();
        } else {
            alert("Error deleting student.");
        }
    }catch(error){
        console.error("Error deleting student:", error);
    }
}
}