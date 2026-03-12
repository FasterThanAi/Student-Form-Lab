const form = document.getElementById('registrationForm');
const statusMsg = document.getElementById('statusMessage');

// Load students automatically when the page opens
window.onload = loadStudents;

// --- FEATURE 1: ADD STUDENT ---
form.onsubmit = async (event) => {
    event.preventDefault();

    const studentData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        rollNumber: document.getElementById('rollNumber').value
    };

    try {
        const response = await fetch('http://localhost:3000/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
        });

        if (response.ok) {
            statusMsg.textContent = "Success!";
            statusMsg.style.color = "green";
            form.reset(); 
            loadStudents(); // Refresh the table instantly!
        } else {
            statusMsg.textContent = "Failed to submit.";
            statusMsg.style.color = "red";
        }
    } catch (error) {
        statusMsg.textContent = "Server is down!";
        statusMsg.style.color = "red";
    }
};

// --- FEATURE 2: SHOW LIST ---
async function loadStudents() {
    const response = await fetch('http://localhost:3000/students');
    const students = await response.json();
    
    let tableHTML = '';
    
    students.forEach(student => {
        tableHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.rollNumber}</td>
                <td>
                    <button class="delete-btn" onclick="deleteStudent('${student._id}')">Delete</button>
                </td>
            </tr>
        `;
    });
    
    document.getElementById('studentTableBody').innerHTML = tableHTML;
}

// --- FEATURE 3: DELETE STUDENT ---
async function deleteStudent(id) {
    if(confirm("Are you sure you want to delete this student?")) {
        await fetch(`http://localhost:3000/students/${id}`, { method: 'DELETE' });
        loadStudents(); // Refresh the table after deleting
    }
}