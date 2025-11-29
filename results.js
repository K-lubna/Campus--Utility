import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

async function loadResults() {
  const rollNo = "001"; // Replace with logged-in student's rollNo
  const resultsContainer = document.getElementById("resultsContainer");

  try {
    const subjectsRef = collection(db, "results", rollNo, "subjects");
    const subjectsSnapshot = await getDocs(subjectsRef);

    if (subjectsSnapshot.empty) {
      resultsContainer.innerHTML = "<p>No subjects found.</p>";
      return;
    }

    let totalMarks = 0;
    let subjectCount = 0;
    let html = "<table>";
    html += "<tr><th>Subject</th><th>Code</th><th>Marks</th><th>Grade</th></tr>";

    subjectsSnapshot.forEach(doc => {
      const subject = doc.data();
      const marks = subject.marks || 0;
      totalMarks += marks;
      subjectCount++;
      html += `<tr>
        <td>${subject.studentName || doc.id}</td>
        <td>${subject.code || '-'}</td>
        <td>${marks}</td>
        <td>${subject.grade || '-'}</td>
      </tr>`;
    });

    const percentage = ((totalMarks / (subjectCount * 100)) * 100).toFixed(2);
    html += `<tr><th colspan="2">Total</th><th>${totalMarks}</th><th>-</th></tr>`;
    html += `<tr><th colspan="2">Percentage</th><th>${percentage}%</th><th>-</th></tr>`;
    html += "</table>";

    resultsContainer.innerHTML = html;

  } catch (error) {
    console.error("Error fetching results:", error);
    resultsContainer.innerHTML = "<p>Error loading results.</p>";
  }
}

loadResults();
