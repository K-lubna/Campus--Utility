import { auth, db } from "./firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { setDoc, doc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

document.getElementById("signupBtn").addEventListener("click", async () => {
  const name = document.getElementById("name").value;
  const reg = document.getElementById("reg").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  if (!name || !reg || !email || !password) {
    alert("Please fill all fields!");
    return;
  }

  try {
    // Create authentication account
    const userCred = await createUserWithEmailAndPassword(auth, email, password);
    const uid = userCred.user.uid;

    // Save user details inside users collection
    await setDoc(doc(db, "users", uid), {
      uid,
      name,
      reg,
      email,
      role
    });

    // 👇 NEW: If user is a student, also add to students collection
    if (role === "student") {
      await setDoc(doc(db, "students", uid), {
        uid,
        name,
        reg,
        email
      });
    }

    alert("Signup successful!");
    window.location.href = "login.html";

  } catch (error) {
    alert("Error: " + error.message);
  }
});
