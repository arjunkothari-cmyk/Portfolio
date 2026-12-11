/* ============ EDIT YOUR CONTENT HERE ============ */
const CONFIG = {
  github: "https://github.com/arjunkothari-cmyk",
  linkedin: "https://www.linkedin.com/in/arjun-kothari-a39265342/",
  email: "arjunnkotharii@gmail.com",
  tryhackme: "" // paste your PUBLIC profile link, e.g. https://tryhackme.com/p/yourusername
};

// Leave a link as "" and the site shows a dashed "add later" placeholder.
const PROJECTS = [
  {
    id: "sentinellog",
    title: "SentinelLog: Python Log Analyzer",
    status: "Built and working",
    done: true,
    summary: "Reads raw Apache/server logs and flags SQL injection, XSS and brute force attempts, then writes a structured security report.",
    what: "A Python tool that parses server logs and detects common web attacks using regex signature rules. It pulls out the IP address, timestamp, request method, URL and status code of each request.",
    why: "I wanted to understand the real workflow of a SOC analyst: collect logs, analyze them, detect attacks, and report what happened.",
    objective: "Turn raw web server logs into a clear report that shows the attack type, how many times it happened, which IPs were suspicious, and when.",
    tools: ["Python", "Regex", "File handling", "Linux", "Log analysis"],
    did: [
      "Wrote a parser that extracts IP, timestamp, method, URL and status code from Apache-style log lines",
      "Built pattern-matching rules for SQL injection, cross-site scripting and brute force login attempts",
      "Generated a structured report with attack type, count, suspicious IPs and timestamps",
      "Tested the detection on sample attack logs"
    ],
    skills: ["Log parsing", "Signature-based detection", "Regex", "Python scripting", "Security reporting"],
    outcome: "A working analyzer, tested on sample attack logs, that produces a readable report from raw logs.",
    relevance: "SOC analysts read web logs daily to spot attacks. SentinelLog shows the same detect-and-report loop on a small scale.",
    evidence: {
      repo: "https://github.com/arjunkothari-cmyk/SentinelLog",
      writeup: "", demo: "", docs: "", shots: ["Sample log input", "Generated report", "Attack detection output"]
    }
  },
  {
    id: "ids-ips-lab",
    title: "IDS/IPS Threat Detection Lab",
    status: "Lab built and tested",
    done: true,
    summary: "A home lab where I attack my own network, then study the alerts Snort and Suricata raise.",
    what: "A hands-on lab that shows how intrusion detection and prevention systems work on a real network. I configured Snort and Suricata, generated malicious traffic, and analyzed the alerts.",
    why: "I wanted to see how detection works from the inside: what traffic triggers a rule, and what an analyst sees afterwards.",
    objective: "Detect simulated attacks, read the alert logs, and tune rules to cut false positives.",
    tools: ["Snort", "Suricata", "Wireshark", "Nmap", "Kali Linux", "TCP/IP"],
    did: [
      "Configured Snort and Suricata for intrusion detection",
      "Captured packets with Wireshark and scanned the network with Nmap to validate detections",
      "Simulated port scanning, ping flood, SQL injection attempts and brute force logins",
      "Read alert logs to find the attack source, destination, triggered rule and severity",
      "Tuned rules to reduce false positives and improve accuracy"
    ],
    skills: ["IDS/IPS configuration", "Packet analysis", "Alert triage", "Rule tuning", "Networking and TCP/IP"],
    outcome: "A working lab tested with multiple attack scenarios, and a clear understanding that IDS only detects while IPS detects and blocks.",
    relevance: "SOC teams triage IDS alerts all day, and false positives waste their time. Tuning rules is a real part of the job.",
    evidence: {
      repo: "", writeup: "", demo: "", docs: "",
      shots: ["Lab network diagram", "Snort/Suricata alert output", "Wireshark capture"]
    }
  }
];

const COMPETITIONS = [
  // { name:"", result:"", involved:"", areas:"", learned:"", evidence:"" }
];

const LEARNING = [
  { name: "TryHackMe: Pre Security", status: "Completed", done: true, note: "Networking, Linux and web basics." },
  { name: "TryHackMe: Cyber Security 101", status: "Completed", done: true, note: "Core security concepts and hands-on rooms." },
  { name: "TryHackMe: SOC Analyst path", status: "In progress", done: false, note: "Now preparing for the SOC Analyst L2 path: SIEM, incident response and threat hunting." },
  { name: "Web application VAPT practice", status: "Ongoing", done: false, note: "OWASP Top 10, Burp Suite and API security concepts, with a focus on clear report writing." }
];
const LEARNING_STATS = "Rooms completed: [add number]";

const CERTIFICATIONS = [
  // { name:"", why:"", areas:"", link:"" }
];

const COMMUNITY = [
  // { title:"", impact:"" }
];
/* ============ END OF CONTENT ============ */

const $ = (s) => document.querySelector(s);
const link = (label, url, main) => url
  ? `<a class="btn${main ? " main" : ""}" href="${url}" target="_blank" rel="noopener">${label}</a>`
  : `<span class="btn pending">${label} (add later)</span>`;
const chips = (a) => `<div class="chips">${a.map((t) => `<span class="chip">${t}</span>`).join("")}</div>`;
const empty = (msg) => `<div class="card empty"><p>${msg}</p></div>`;

/* Links */
const mail = "mailto:" + CONFIG.email;
$("#hero-links").innerHTML = link("GitHub", CONFIG.github, true) + link("LinkedIn", CONFIG.linkedin) + (CONFIG.tryhackme ? link("TryHackMe", CONFIG.tryhackme) : "");
$("#contact-links").innerHTML = link("GitHub", CONFIG.github) + link("LinkedIn", CONFIG.linkedin) + link("Email: " + CONFIG.email, mail, true);
$("#yr").textContent = new Date().getFullYear();

/* Projects */
$("#projects-grid").innerHTML = PROJECTS.map((p) => `
  <button class="card" data-id="${p.id}" aria-haspopup="dialog">
    <span class="st ${p.done ? "done" : "wip"}">${p.status}</span>
    <h3>${p.title}</h3>
    <p>${p.summary}</p>
    ${chips(p.tools)}
    <span class="more">View project details</span>
  </button>`).join("");

const dlg = $("#pdlg");
function sec(title, body) { return `<div class="pd-sec"><h4>${title}</h4>${body}</div>`; }
function openProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  const e = p.evidence;
  $("#pd-body").innerHTML = `
    <span class="st ${p.done ? "done" : "wip"}">${p.status}</span>
    <h3 id="pd-title" style="font-size:1.6rem;margin:10px 0 4px">${p.title}</h3>
    ${sec("What was the project?", `<p>${p.what}</p>`)}
    ${sec("Why I built it", `<p>${p.why}</p>`)}
    ${sec("Objective", `<p>${p.objective}</p>`)}
    ${sec("Tools and technologies", chips(p.tools))}
    ${sec("What I did", `<ul>${p.did.map((d) => `<li>${d}</li>`).join("")}</ul>`)}
    ${sec("Skills developed", chips(p.skills))}
    ${sec("Outcome", `<p>${p.outcome}</p>`)}
    ${sec("Real-world relevance", `<p>${p.relevance}</p>`)}
    ${sec("Evidence", `
      <div class="actions" style="margin-top:6px">
        ${link("GitHub repository", e.repo, true)}${link("Write-up", e.writeup)}${link("Demo", e.demo)}${link("Technical documentation", e.docs)}
      </div>
      <div class="shots">${e.shots.map((s) => `<div class="shot">Screenshot placeholder:<br>${s}</div>`).join("")}</div>`)}`;
  dlg.showModal();
  dlg.scrollTop = 0;
}
$("#projects-grid").addEventListener("click", (ev) => {
  const c = ev.target.closest(".card[data-id]");
  if (c) openProject(c.dataset.id);
});
$("#pd-close").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", (ev) => { if (ev.target === dlg) dlg.close(); });

/* Competitions */
$("#comp-list").innerHTML = COMPETITIONS.length
  ? COMPETITIONS.map((c) => `<div class="card"><h3>${c.name}</h3><dl class="kv" style="margin-top:12px">
      <dt>Result</dt><dd>${c.result}</dd><dt>What it involved</dt><dd>${c.involved}</dd>
      <dt>Areas covered</dt><dd>${c.areas}</dd><dt>What I learned</dt><dd>${c.learned}</dd>
      <dt>Evidence</dt><dd>${c.evidence || "Placeholder: add a link"}</dd></dl></div>`).join("")
  : empty("No competitions listed yet. CTFs and hackathons will appear here, with the result, the challenge areas, and what I learned.");

/* Practical learning */
$("#learn-grid").innerHTML = LEARNING.map((l) => `
  <div class="card" style="display:grid;gap:10px;align-content:start">
    <span class="st ${l.done ? "done" : "wip"}">${l.status}</span><h3>${l.name}</h3><p>${l.note}</p>
  </div>`).join("") + `
  <div class="card empty" style="display:grid;gap:10px;align-content:start">
    <h3 style="color:var(--tx)">TryHackMe profile</h3>
    <p>${LEARNING_STATS}</p>
    <div class="actions" style="margin:0">${link("Public profile", CONFIG.tryhackme)}${link("Selected write-ups", "")}</div>
  </div>`;

/* Certifications */
$("#cert-list").innerHTML = CERTIFICATIONS.length
  ? CERTIFICATIONS.map((c) => `<div class="card"><h3>${c.name}</h3><dl class="kv" style="margin-top:12px">
      <dt>Why I did it</dt><dd>${c.why}</dd><dt>Areas covered</dt><dd>${c.areas}</dd>
      <dt>Certificate</dt><dd>${c.link ? `<a href="${c.link}" target="_blank" rel="noopener">View certificate</a>` : "Placeholder: add a link"}</dd></dl></div>`).join("")
  : empty("No certifications listed yet. Labs and learning paths are shown in Practical learning, not here.");

/* Community */
$("#comm-list").innerHTML = COMMUNITY.length
  ? COMMUNITY.map((c) => `<div class="card"><h3>${c.title}</h3><p style="margin-top:8px">${c.impact}</p></div>`).join("")
  : empty("Nothing listed yet. Volunteering, mentoring, talks or awards will go here, with the impact of each.");

/* Hero terminal (illustrative output, typed once) */
const LINES = [
  '<span class="c">$</span> python sentinellog.py access.log',
  '<span class="muted">[*] Parsing log entries...</span>',
  '',
  '<span class="r">[!]</span> SQL Injection      detected',
  '<span class="r">[!]</span> XSS                detected',
  '<span class="r">[!]</span> Brute Force        detected',
  '',
  'Report fields:',
  '  attack type, count,',
  '  suspicious IPs, timestamps',
  '',
  '<span class="g">[+] Report generated</span>'
];
const out = $("#term-out");
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  out.innerHTML = LINES.join("\n");
} else {
  let i = 0;
  const t = setInterval(() => {
    out.innerHTML = LINES.slice(0, ++i).join("\n");
    if (i >= LINES.length) clearInterval(t);
  }, 380);
}
