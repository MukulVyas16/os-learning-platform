# OS Visual Lab

**An Interactive and Animated Operating System Learning Platform**

Common portal for the OS Visual Lab project. It introduces the five OS units and links to each group's live simulator.

**Live portal:** https://YOUR-Mukulvyas16.github.io/os-visual-lab/
**Repository:** https://github.com/YOUR-USERNAME/os-visual-lab

## Simulators

| Unit | Topic | Group | Live link |
|------|-------|-------|-----------|
| 1 | Introduction to Operating Systems | Group 1 | (paste URL) |
| 2 | Process and CPU Scheduling | Group 2 | (paste URL) |
| 3 | Synchronization and Deadlocks | Group 3 | (paste URL) |
| 4 | Memory Management | Group 4 | (paste URL) |
| 5 | File Systems and Disk Scheduling | Group 5 | (paste URL) |

## Tech stack

HTML, CSS and vanilla JavaScript. No build step and no dependencies.

## Setup

```bash
git clone https://github.com/Mukulvyas16/os-visual-lab.git
cd os-visual-lab
# open index.html in your browser, or run a local server:
python -m http.server 8000
```

To update a simulator link, edit the `units` array at the top of `script.js` and set the `url` field.

## Deployment (GitHub Pages)

1. Push the code to the `main` branch.
2. Go to Settings > Pages.
3. Under Build and deployment, choose Deploy from a branch, select `main` and `/ (root)`, then save.
4. The site goes live at the URL shown on that page after a minute or two.

## Team TerraForge: contributions

| Member | Enrollment no. | Contribution |
|--------|----------------|--------------|
| Member 1 | | Portal layout and styling |
| Member 2 | | JavaScript, animation and deployment |
| Member 3 | | Coordination with groups and  documentation |
| Member 4 | | Testing and link checking |
## Project structure

```
os-visual-lab/
├── index.html
├── style.css
├── script.js
└── images/
    ├── mukul.jpg
    ├── moksha.jpg
    ├── mitushi.jpg
    └── khushal.jpeg

```