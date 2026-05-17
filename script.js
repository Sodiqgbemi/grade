const gradeForm = document.getElementById("gradeForm");
const studentName = document.getElementById("studentName");
const grade = document.getElementById("grade");
const gradesBody = document.getElementById("gradesBody");
const gradesTable = document.getElementById("gradesTable");
const noStudentsMsg = document.getElementById("noStudentsMsg");
const averageGrade = document.getElementById("averageGrade");
const errorMessage = document.getElementById("errorMessage");

let students = [];

gradeForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = studentName.value.trim();
    const studentGrade = Number(grade.value);

    errorMessage.textContent = "";

    if (name === "" || studentGrade < 0 || studentGrade > 100) {
        errorMessage.textContent = "Please enter valid student details.";
        return;
    }

    const student = {
        name,
        grade: studentGrade
    };

    students.push(student);

    renderStudents();

    gradeForm.reset();
});

function renderStudents() {
    gradesBody.innerHTML = "";

    if (students.length === 0) {
        gradesTable.classList.add("hidden");
        noStudentsMsg.style.display = "block";
        averageGrade.textContent = "0";
        return;
    }

    gradesTable.classList.remove("hidden");
    noStudentsMsg.style.display = "none";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        const status = student.grade >= 50 ? "above average" : "below average";
        const statusClass = student.grade >= 50 ? "above-average" : "below-average";

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td class="${statusClass}">${status}</td>
            <td>
                <button class="btn-delete" onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        `;

        gradesBody.appendChild(row);
    });

    calculateAverage();
}

function calculateAverage() {
    let total = 0;

    students.forEach(student => {
        total += student.grade;
    });

    const average = total / students.length;

    averageGrade.textContent = average.toFixed(1);
}

function deleteStudent(index) {
    students.splice(index, 1);

    renderStudents();
}