/* ============================================================
   EDIT THIS SECTION ONLY.
   Paste each group's GitHub Pages link into `url`.
   Leave url as "" to show a "Coming soon" button.
   ============================================================ */
const units = [
  {
    title: "Introduction to Operating Systems",
    desc: "What an OS does, its structure, system calls and types of operating systems.",
    topics: ["System calls", "Kernel types", "Boot process"],
    group: "Group 1",
    url: "",
    color: "#2a5bd7"
  },
  {
   title: "Process and CPU Scheduling",
    desc: "Watch processes move through states and compare scheduling algorithms.",
    topics: ["FCFS", "SJF", "Round Robin", "Priority"],
    group: "Group 2",
    url: "https://cpu-scheduling-simulator-olive.vercel.app/",
    color: "#1f9d78"
  },
  {
    title: "Synchronization and Deadlocks",
    desc: "Race conditions, semaphores, classic problems and deadlock handling.",
    topics: ["Semaphores", "Dining philosophers", "Banker's algorithm"],
    group: "Group 3",
    url: "https://sanjeevani-setu-os.netlify.app/",
    color: "#d9465f"
  },
  {
    title: "Memory Management",
    desc: "Allocation, paging, segmentation and page replacement step by step.",
    topics: ["Paging", "FIFO", "LRU", "Optimal"],
    group: "Group 4",
    url: "",
    color: "#b07d0f"
  },
  {
    title: "File Systems and Disk Scheduling",
    desc: "File allocation methods and disk head movement for each algorithm.",
    topics: ["FCFS", "SSTF", "SCAN", "C-SCAN"],
    group: "Group 5",
    url: "",
    color: "#7a4fd1"
  }
];

// Team TerraForge: replace with your real names
const team = [
  { name: "Mukul", role: "Portal layout and styling (HTML, CSS)" },
  { name: "Moksha", role: "JavaScript and deployment" },
  { name: "Mitushi", role: "Group coordination and README" },
  { name: "Khushal", role:  "Testing and link checking"},
];

/* ---------- Render unit cards ---------- */
const grid = document.getElementById("unitGrid");
units.forEach((u, i) => {
  const card = document.createElement("article");
  card.className = "card";
  card.style.setProperty("--c", u.color);

  const tags = u.topics.map(t => `<li>${t}</li>`).join("");
  const ready = Boolean(u.url);
  const button = ready
    ? `<a class="launch" href="${u.url}" target="_blank" rel="noopener">Launch simulator</a>`
    : `<a class="launch disabled" aria-disabled="true">Coming soon</a>`;

  card.innerHTML = `
    <h3>Unit ${i + 1}: ${u.title}</h3>
    <p>${u.desc}</p>
    <ul class="tags">${tags}</ul>
    <span class="meta">Built by ${u.group}</span>
    ${button}`;
  grid.appendChild(card);
});

/* ---------- Render team ---------- */
const teamGrid = document.getElementById("teamGrid");
team.forEach(m => {
  const c = document.createElement("div");
  c.className = "card";
  c.innerHTML = `<h3>${m.name}</h3><span class="role">${m.role}</span>`;
  teamGrid.appendChild(c);
});

/* ---------- Mobile menu ---------- */
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.addEventListener("click", () => {
  links.classList.remove("open");
  toggle.setAttribute("aria-expanded", false);
});

/* ---------- Hero: Round Robin demo ---------- */
(function roundRobin() {
  const QUANTUM = 2;
  const initial = [
    { id: 1, left: 5 }, { id: 2, left: 3 },
    { id: 3, left: 4 }, { id: 4, left: 2 }
  ];
  const gantt = document.getElementById("gantt");
  const queueEl = document.getElementById("queue");
  const clock = document.getElementById("clock");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let queue, time;

  function reset() {
    queue = initial.map(p => ({ ...p }));
    time = 0;
    gantt.innerHTML = "";
    draw();
  }

  function draw() {
    queueEl.innerHTML = queue
      .map(p => `<div class="chip p${p.id}">P${p.id}</div>`).join("");
    clock.textContent = `t = ${time}`;
  }

  function step() {
    if (queue.length === 0) { setTimeout(reset, 1800); return; }
    const p = queue.shift();
    const run = Math.min(QUANTUM, p.left);
    p.left -= run;
    time += run;

    const slice = document.createElement("div");
    slice.className = `slice p${p.id}`;
    slice.style.width = `${run * 22}px`;
    slice.textContent = `P${p.id}`;
    gantt.appendChild(slice);

    if (p.left > 0) queue.push(p);
    draw();
    setTimeout(step, 900);
  }

  reset();
  if (reduced) {
    while (queue.length) {
      const p = queue.shift();
      const run = Math.min(QUANTUM, p.left);
      p.left -= run; time += run;
      gantt.insertAdjacentHTML("beforeend",
        `<div class="slice p${p.id}" style="width:${run * 22}px">P${p.id}</div>`);
      if (p.left > 0) queue.push(p);
    }
    draw();
  } else {
    setTimeout(step, 900);
  }
})();