 let students = JSON.parse(localStorage.getItem("students")) || [];
    let editingIndex = -1; // -1 means adding new

    // Load and display on start
    document.addEventListener("DOMContentLoaded", () => {
      renderTable();
    });

    function renderTable() {
      const tbody = document.getElementById("tableBody");
      tbody.innerHTML = "";

      if (students.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:#999; padding:40px;">
          No students yet. Click "Add New Student" to begin!
        </td></tr>`;
        updateStats();
        return;
      }

      students.forEach((student, index) => {
        const row = document.createElement("tr");

        const grade = student.score >= 90 ? "A" :
                     student.score >= 80 ? "B" :
                     student.score >= 70 ? "C" :
                     student.score >= 60 ? "D" : "F";

        row.innerHTML = `
          <td>${index + 1}</td>
          <td><strong>${student.name}</strong></td>
          <td>${student.age}</td>
          <td>${student.score}</td>
          <td><strong style="color:${grade==='A'?'#27ae60':grade==='B'?'#3498db':grade==='C'?'#f39c12':grade==='D'?'#e67e22':'#e74c3c'}">${grade}</strong></td>
          <td class="actions">
            <i class="fas fa-edit edit" onclick="editStudent(${index})" title="Edit"></i>
            <i class="fas fa-trash delete" onclick="deleteStudent(${index})" title="Delete"></i>
          </td>
        `;
        tbody.appendChild(row);
      });

      updateStats();
    }

    function updateStats() {
      document.getElementById("total").textContent = students.length;
      if (students.length > 0) {
        const avg = students.reduce((sum, s) => sum + s.score, 0) / students.length;
        document.getElementById("average").textContent = avg.toFixed(2);
      }
    }

    function saveToStorage() {
      localStorage.setItem("students", JSON.stringify(students));
    }

    function openAddModal() {
      editingIndex = -1;
      document.getElementById("modalTitle").textContent = "Add New Student";
      document.getElementById("name").value = "";
      document.getElementById("age").value = "";
      document.getElementById("score").value = "";
      document.getElementById("modal").style.display = "flex";
    }

    function editStudent(index) {
      editingIndex = index;
      const s = students[index];
      document.getElementById("modalTitle").textContent = "Edit Student";
      document.getElementById("name").value = s.name;
      document.getElementById("age").value = s.age;
      document.getElementById("score").value = s.score;
      document.getElementById("modal").style.display = "flex";
    }

    function saveStudent() {
      const name = document.getElementById("name").value.trim();
      const age = parseInt(document.getElementById("age").value);
      const score = parseFloat(document.getElementById("score").value);

      if (!name || isNaN(age) || isNaN(score) || score < 0 || score > 100) {
        alert("Please fill all fields correctly!");
        return;
      }

      if (editingIndex === -1) {
        students.push({ name, age, score });
      } else {
        students[editingIndex] = { name, age, score };
      }

      saveToStorage();
      renderTable();
      closeModal();
    }

    function deleteStudent(index) {
      if (confirm(`Delete ${students[index].name}?`)) {
        students.splice(index, 1);
        saveToStorage();
        renderTable();
      }
    }

    function clearAll() {
      if (confirm("Delete ALL students? This cannot be undone!")) {
        students = [];
        localStorage.removeItem("students");
        renderTable();
      }
    }

    function closeModal() {
      document.getElementById("modal").style.display = "none";
    }

    function refreshTable() {
      renderTable();
    }

    // Close modal when clicking outside
    window.onclick = function(e) {
      const modal = document.getElementById("modal");
      if (e.target === modal) closeModal();
    }