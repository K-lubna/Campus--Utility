import { db } from "./firebase.js";
import {
  collection,
  getDocs,
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let selectedSubjects = [];

// ==============================
// LOAD SUBJECTS FROM FIRESTORE
// ==============================
async function loadSubjects() {
  const subjectsSnap = await getDocs(collection(db, "subjects"));
  const dropdown = document.getElementById("subjectDropdown");

  dropdown.innerHTML = `<option value="">Select Subject</option>`;

  subjectsSnap.forEach(docSnap => {
    const data = docSnap.data();
    dropdown.innerHTML += `
      <option value="${docSnap.id}" 
              data-name="${data.name}" 
              data-credits="${data.credits}">
        ${docSnap.id} - ${data.name}
      </option>
    `;
  });
}

window.addEventListener("load", loadSubjects);

// ==============================
// ADD SUBJECT ROW
// ==============================
document.getElementById("addSubjectBtn").addEventListener("click", () => {
  const dropdown = document.getElementById("subjectDropdown");
  const grade = document.getElementById("grade").value;

  if (!dropdown.value || !grade) {
    alert("Select subject and grade");
    return;
  }

  const code = dropdown.value;
  const name = dropdown.options[dropdown.selectedIndex].dataset.name;
  const credits = dropdown.options[dropdown.selectedIndex].dataset.credits;

  selectedSubjects.push({ code, name, credits, grade });

  updateSubjectListUI();
});

// ==============================
// UPDATE UI TABLE
// ==============================
function updateSubjectListUI() {
  const list = document.getElementById("subjectList");
  list.innerHTML = "";

  selectedSubjects.forEach((sub, index) => {
    list.innerHTML += `
      <tr>
        <td>${sub.code}</td>
        <td>${sub.name}</td>
        <td>${sub.credits}</td>
        <td>${sub.grade}</td>
        <td>
          <button class="remove-btn" onclick="removeSubject(${index})">Remove</button>
        </td>
      </tr>
    `;
  });
}

window.removeSubject = (index) => {
  selectedSubjects.splice(index, 1);
  updateSubjectListUI();
};

// ==============================
// SAVE RESULTS TO FIRESTORE
// ==============================
document.getElementById("saveResultsBtn").addEventListener("click", async () => {

  const uid = document.getElementById("studentUID").value;
  const sem = document.getElementById("semester").value;
  const sgpa = document.getElementById("sgpa").value;
  const credits = document.getElementById("credits").value;

  if (!uid || !sem || !sgpa || !credits) {
    alert("Fill all details");
    return;
  }

  await setDoc(doc(db, "results", `${uid}_SEM${sem}`), {
    studentUID: uid,
    semester: sem,
    sgpa: sgpa,
    credits: credits,
    subjects: selectedSubjects
  });

  alert("Results saved successfully!");
});
