import { db } from "./firebase.js";
import {
  collection,
  doc,
  getDocs,
  setDoc,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let currentStudents = [];
let attendanceState = {};

// ================================
// HOOK UP BUTTONS (THIS WAS MISSING)
// ================================
document.getElementById("loadStudentsBtn")
  .addEventListener("click", loadStudentsForAttendance);

document.getElementById("saveAttendanceBtn")
  .addEventListener("click", saveAttendance);

// ================================
// LOAD STUDENTS FROM students COLLECTION
// ================================
async function loadStudentsForAttendance() {
  const dateInput = document.getElementById("attDate").value;
  if (!dateInput) { 
    alert("Select a date");
    return; 
  }

  const studentsSnap = await getDocs(collection(db, "students"));
  const list = document.getElementById("attendanceList");

  list.innerHTML = "";
  currentStudents = [];
  attendanceState = {};

  studentsSnap.forEach(s => {
    const data = s.data();
    const uid = s.id;

    currentStudents.push({ uid, ...data });

    attendanceState[uid] = true;

    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `
      <div>
        <strong>${data.name}</strong><br>
        <small>${data.reg}</small>
      </div>
      <div>
        <label>
          <input type="checkbox" checked data-uid="${uid}" class="attChk"> Present
        </label>
      </div>
    `;
    list.appendChild(row);
  });

  document.querySelectorAll(".attChk").forEach(chk => {
    chk.addEventListener("change", e => {
      const uid = e.target.getAttribute("data-uid");
      attendanceState[uid] = e.target.checked;
    });
  });
}

// ================================
// SAVE ATTENDANCE
// ================================
async function saveAttendance() {
  const dateInput = document.getElementById("attDate").value;
  if (!dateInput) {
    alert("Please choose a date first.");
    return;
  }

  // Loop through each student's attendance and save inside subcollection "records"
  for (let uid in attendanceState) {
    const studentRef = doc(db, "attendance", dateInput, "records", uid);

    await setDoc(studentRef, {
      present: attendanceState[uid],
      subject: "General"
    }, { merge: true });
  }

  alert("Attendance saved!");
}
