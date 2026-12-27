const API = 'https://student-management-system-6uti.onrender.com/students';

// Get students from backend
async function getStudents() {

    const response = await fetch(API);
    const students = await response.json();

    const list = document.getElementById('studentList');

    list.innerHTML = '';

    students.forEach(student => {

        list.innerHTML += `
            <div class="student">
                <h3>${student.name}</h3>
                <p>${student.branch}</p>
                <p>${student.city}</p>
                <button onclick="editStudent(${student.id}, '${student.name}', '${student.branch}', '${student.city}')">
                Edit
                </button>

                <button onclick="deleteStudent(${student.id})">
                    Delete
                </button>

            </div>
        `;

    });
}

// Load students when page opens
getStudents();
async function addStudent() {

    const name = document.getElementById('name').value;
    const branch = document.getElementById('branch').value;
    const city = document.getElementById('city').value;

    const response = await fetch(API, {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            name: name,
            branch: branch,
            city: city
        })
    });

    const result = await response.json();

    alert(result.message);

    getStudents();
}

async function deleteStudent(id) {

    const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
    });

    const result = await response.json();

    alert(result.message);

    getStudents();
}

function editStudent(id, name, branch, city) {

    editId = id;

    document.getElementById('name').value = name;
    document.getElementById('branch').value = branch;
    document.getElementById('city').value = city;

}

let editId = null;
async function updateStudent() {

    const name = document.getElementById('name').value;
    const branch = document.getElementById('branch').value;
    const city = document.getElementById('city').value;

    if (editId === null) {
        alert('Please select a student to edit');
        return;
    }

    const response = await fetch(`${API}/${editId}`, {

        method: 'PUT',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            name,
            branch,
            city
        })

    });

    const result = await response.json();

    alert(result.message);

    editId = null;

    getStudents();

}