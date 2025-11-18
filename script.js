// ================================
// INITIALIZE ARRAYS (LOAD SAVED DATA)
// ================================
let students = [];
let grades = [];

loadData(); // Load from localStorage when page loads

// ================================
// ADD STUDENT
// ================================
function addStudent() {
    let name = document.getElementById("studentName").value;
    let grade = parseInt(document.getElementById("studentGrade").value);

    if (name === "" || isNaN(grade)) {
        showOutput("Please enter complete details.");
        return;
    }

    students.push(name);
    grades.push(grade);

    saveData(); // Save new state

    showOutput(`Added: ${name} - Grade: ${grade}`);

    document.getElementById("studentName").value = "";
    document.getElementById("studentGrade").value = "";
}

// ================================
// MENU ACTIONS (SWITCH)
// ================================
function performAction() {
    let option = document.getElementById("actionMenu").value;

    switch(option) {
        case "1": viewAllStudents(); break;
        case "2": showClassAverage(); break;
        case "3": showHighestGrade(); break;
        case "4": showLowestGrade(); break;
        case "5": sortByHighest(); break;
        case "6": searchStudent(); break;
        case "7": deleteStudent(); break;
        case "8": editStudent(); break;
        default: showOutput("Invalid option.");
    }
}

// ================================
// VIEW ALL STUDENTS
// ================================
function viewAllStudents() {
    if (students.length === 0) return showOutput("No students found.");

    let result = "<b>Student List:</b><br>";

    for (let i = 0; i < students.length; i++) {
        let status = grades[i] >= 75 ? "PASSED" : "FAILED";
        result += `${i+1}. ${students[i]} - ${grades[i]} (${status})<br>`;
    }

    showOutput(result);
}

// ================================
// CLASS AVERAGE
// ================================
function showClassAverage() {
    if (grades.length === 0) return showOutput("No grades available.");

    let sum = 0;
    for (let i = 0; i < grades.length; i++) sum += grades[i];

    let average = sum / grades.length;
    showOutput(`Class Average: ${average.toFixed(2)}`);
}

// ================================
// HIGHEST GRADE
// ================================
function showHighestGrade() {
    if (grades.length === 0) return showOutput("No grades available.");

    let highest = Math.max(...grades);
    let index = grades.indexOf(highest);

    showOutput(`Highest Grade: ${highest} (by ${students[index]})`);
}

// ================================
// LOWEST GRADE
// ================================
function showLowestGrade() {
    if (grades.length === 0) return showOutput("No grades available.");

    let lowest = Math.min(...grades);
    let index = grades.indexOf(lowest);

    showOutput(`Lowest Grade: ${lowest} (by ${students[index]})`);
}

// ================================
// SORT BY HIGHEST (Bubble Sort)
// ================================
function sortByHighest() {
    for (let i = 0; i < grades.length - 1; i++) {
        for (let j = 0; j < grades.length - 1 - i; j++) {
            if (grades[j] < grades[j + 1]) {
                [grades[j], grades[j+1]] = [grades[j+1], grades[j]];
                [students[j], students[j+1]] = [students[j+1], students[j]];
            }
        }
    }

    saveData();
    viewAllStudents();
}

// ================================
// SEARCH STUDENT
// ================================
function searchStudent() {
    let name = prompt("Enter student name to search:");
    if (!name) return;

    let index = students.indexOf(name);
    if (index === -1) {
        showOutput("Student not found.");
        return;
    }

    showOutput(`Found: ${students[index]} - Grade: ${grades[index]}`);
}

// ================================
// DELETE STUDENT
// ================================
function deleteStudent() {
    let name = prompt("Enter student name to delete:");
    if (!name) return;

    let index = students.indexOf(name);
    if (index === -1) return showOutput("Student not found.");

    students.splice(index, 1);
    grades.splice(index, 1);

    saveData();

    showOutput(`${name} has been deleted.`);
}

// ================================
// EDIT STUDENT
// ================================
function editStudent() {
    let name = prompt("Enter student name to edit:");
    if (!name) return;

    let index = students.indexOf(name);
    if (index === -1) return showOutput("Student not found.");

    let newName = prompt("Enter new name:", students[index]);
    let newGrade = parseInt(prompt("Enter new grade:", grades[index]));

    if (!newName || isNaN(newGrade)) return showOutput("Invalid input.");

    students[index] = newName;
    grades[index] = newGrade;

    saveData();

    showOutput("Student updated successfully.");
}

// ================================
// DISPLAY OUTPUT
// ================================
function showOutput(msg) {
    document.getElementById("output").innerHTML = msg;
}

// ================================
// SAVE + LOAD DATA FROM localStorage
// ================================
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("grades", JSON.stringify(grades));
}

function loadData() {
    let s = localStorage.getItem("students");
    let g = localStorage.getItem("grades");

    if (s && g) {
        students = JSON.parse(s);
        grades = JSON.parse(g);
    }
}