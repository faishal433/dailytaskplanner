// ==========================================
// 1. MENGAMBIL ELEMEN DARI HTML
// ==========================================
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

const totalTasksEl = document.getElementById("total-tasks");
const completedTasksEl = document.getElementById("completed-tasks");
const pendingTasksEl = document.getElementById("pending-tasks");

// ==========================================
// 2. DATA TUGAS
// ==========================================
// Setiap tugas berbentuk: { id: 1, text: "Belajar JS", completed: false }
let tasks = [];
const STORAGE_KEY = "smartTaskPlannerTasks";

// Mengambil data yang tersimpan di browser
function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    tasks = saved ? JSON.parse(saved) : [];
  } catch (error) {
    tasks = [];
  }
}

// Menyimpan data ke browser agar tidak hilang saat halaman di-refresh
function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Gagal menyimpan tugas:", error);
  }
}

// ==========================================
// 3. MENAMPILKAN TUGAS KE HALAMAN
// ==========================================
function renderTasks() {
  // Kosongkan daftar dulu, lalu buat ulang dari data
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const li = document.createElement("li");
    li.dataset.id = task.id;

    if (task.completed) {
      li.classList.add("completed");
    }

    // Teks tugas
    const textSpan = document.createElement("span");
    textSpan.className = "task-text";
    textSpan.textContent = task.text;

    // Wadah tombol
    const actions = document.createElement("div");
    actions.className = "task-actions";

    // Tombol selesai / batal
    const completeBtn = document.createElement("button");
    completeBtn.className = "complete-btn";
    completeBtn.textContent = task.completed ? "Undo" : "Done";

    // Tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(textSpan);
    li.appendChild(actions);
    taskList.appendChild(li);
  });

  updateStats();
  toggleEmptyMessage();
}

// ==========================================
// 4. STATISTIK & PESAN KOSONG
// ==========================================
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(function (task) {
    return task.completed;
  }).length;
  const pending = total - completed;

  totalTasksEl.textContent = total;
  completedTasksEl.textContent = completed;
  pendingTasksEl.textContent = pending;
}

function toggleEmptyMessage() {
  if (tasks.length === 0) {
    emptyMessage.classList.remove("hidden");
  } else {
    emptyMessage.classList.add("hidden");
  }
}

// ==========================================
// 5. FUNGSI TAMBAH, SELESAI, DAN HAPUS
// ==========================================
function addTask(text) {
  const newTask = {
    id: Date.now(), // angka unik berdasarkan waktu
    text: text,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(function (task) {
    if (task.id === id) {
      return { id: task.id, text: task.text, completed: !task.completed };
    }
    return task;
  });

  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });

  saveTasks();
  renderTasks();
}

// ==========================================
// 6. EVENT LISTENER
// ==========================================

// Saat form dikirim (tombol Add Task ditekan atau tekan Enter)
taskForm.addEventListener("submit", function (event) {
  event.preventDefault(); // cegah halaman reload

  const text = taskInput.value.trim();
  if (text === "") return; // abaikan jika kosong atau hanya spasi

  addTask(text);
  taskForm.reset();
  taskInput.focus();
});

// Saat tombol di dalam daftar diklik (Done / Undo / Delete)
taskList.addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  const li = button.closest("li");
  const id = Number(li.dataset.id);

  if (button.classList.contains("complete-btn")) {
    toggleTask(id);
  } else if (button.classList.contains("delete-btn")) {
    deleteTask(id);
  }
});

// ==========================================
// 7. MENJALANKAN APLIKASI
// ==========================================
loadTasks();
renderTasks();