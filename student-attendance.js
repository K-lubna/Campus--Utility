import { auth, db } from "./firebase.js";
import {
  collection,
  getDocs,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// When user logs in
auth.onAuthStateChanged(async (user) => {
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  loadAttendance(user.uid);
});

async function loadAttendance(uid) {
  const overallPct = document.getElementById("overallPct");
  const subjectList = document.getElementById("subjectList");
  const monthlyTable = document.getElementById("monthlyTable");

  const attendanceSnap = await getDocs(collection(db, "attendance"));

  let totalDays = 0;
  let presentDays = 0;

  const monthly = {};

  attendanceSnap.forEach(docSnap => {
    const date = docSnap.id;
    const data = docSnap.data();

    // Check if this student's UID exists in the attendance document
    if (data[uid] !== undefined) {
      totalDays++;

      const isPresent = data[uid] === true;
      if (isPresent) presentDays++;

      // Monthly calculation
      const month = date.substring(0, 7);
      if (!monthly[month]) monthly[month] = { present: 0, total: 0 };
      monthly[month].total++;
      if (isPresent) monthly[month].present++;
    }
  });

  // Update overall attendance
  if (totalDays > 0) {
    const pct = ((presentDays / totalDays) * 100).toFixed(1);
    overallPct.innerText = pct + "%";
  } else {
    overallPct.innerText = "0%";
  }

  // Subject list (you don't have subjects, so show general)
  subjectList.innerHTML = `
    <p><strong>General Attendance:</strong> ${presentDays}/${totalDays} days</p>
  `;

  // Monthly trends
  monthlyTable.innerHTML = "<ul>";
  Object.keys(monthly).forEach(m => {
    const stats = monthly[m];
    const pct = ((stats.present / stats.total) * 100).toFixed(1);
    monthlyTable.innerHTML += `<li>${m}: ${pct}% (${stats.present}/${stats.total})</li>`;
  });
  monthlyTable.innerHTML += "</ul>";
}
