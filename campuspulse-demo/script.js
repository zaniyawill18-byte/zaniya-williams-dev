const searchInput = document.getElementById("searchInput");
const riskFilter = document.getElementById("riskFilter");
const studentRows = document.querySelectorAll(".student-row");
const noResults = document.getElementById("noResults");
const printButton = document.getElementById("printButton");

const modal = document.getElementById("studentModal");
const closeModalButton = document.getElementById("closeModal");
const modalName = document.getElementById("modalName");
const modalMajor = document.getElementById("modalMajor");
const modalGpa = document.getElementById("modalGpa");
const modalAttendance = document.getElementById("modalAttendance");
const modalRisk = document.getElementById("modalRisk");

function filterStudents() {
    const searchText = searchInput.value.toLowerCase().trim();
    const selectedRisk = riskFilter.value;
    let visibleRows = 0;

    studentRows.forEach(function (row) {
        const name = row.dataset.name.toLowerCase();
        const major = row.dataset.major.toLowerCase();
        const risk = row.dataset.risk;
        const matchesText = name.includes(searchText) || major.includes(searchText);
        const matchesRisk = selectedRisk === "All" || risk === selectedRisk;
        const shouldShow = matchesText && matchesRisk;

        row.hidden = !shouldShow;
        if (shouldShow) {
            visibleRows += 1;
        }
    });

    noResults.hidden = visibleRows !== 0;
}

function openStudentModal(row) {
    modalName.textContent = row.dataset.name;
    modalMajor.textContent = row.dataset.major;
    modalGpa.textContent = row.dataset.gpa;
    modalAttendance.textContent = row.dataset.attendance;
    modalRisk.textContent = row.dataset.risk;
    modal.hidden = false;
    closeModalButton.focus();
}

function closeStudentModal() {
    modal.hidden = true;
}

searchInput.addEventListener("input", filterStudents);
riskFilter.addEventListener("change", filterStudents);
printButton.addEventListener("click", function () {
    window.print();
});

studentRows.forEach(function (row) {
    row.addEventListener("click", function () {
        openStudentModal(row);
    });

    row.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openStudentModal(row);
        }
    });
});

closeModalButton.addEventListener("click", closeStudentModal);
modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        closeStudentModal();
    }
});
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) {
        closeStudentModal();
    }
});

const studentData = JSON.parse(document.getElementById("studentData").textContent);
const studentNames = studentData.map(function (student) {
    return student.name.split(" ")[0];
});
const gpaScores = studentData.map(function (student) {
    return student.gpa;
});
const attendanceScores = studentData.map(function (student) {
    return student.attendance;
});

if (typeof Chart !== "undefined") {
    Chart.defaults.color = "#c8c8c8";
    Chart.defaults.borderColor = "#302b1d";

    new Chart(document.getElementById("gpaChart"), {
        type: "bar",
        data: {
            labels: studentNames,
            datasets: [{
                label: "GPA",
                data: gpaScores,
                backgroundColor: "#d4af37",
                borderColor: "#f5d76e",
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true, max: 4 } }
        }
    });

    new Chart(document.getElementById("attendanceChart"), {
        type: "line",
        data: {
            labels: studentNames,
            datasets: [{
                label: "Attendance %",
                data: attendanceScores,
                borderColor: "#d4af37",
                backgroundColor: "#f5d76e",
                borderWidth: 3,
                pointRadius: 5,
                tension: 0.25
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { y: { beginAtZero: true, max: 100 } }
        }
    });
}
