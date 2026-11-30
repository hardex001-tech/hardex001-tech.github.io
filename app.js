"use strict";

/* ==========================================================================
   AdeXploit | Visual Identity Restoration & Verified Project Engine
   Owner: Abdulrazaq Adeyemi
   ========================================================================== */

const DIAGRAM_SVGS = {
  netguard: `
    <svg class="project-diagram-svg" viewBox="0 0 460 220" role="img" aria-label="Architecture illustration of NetGuard Domain and Port Auditor">
      <defs>
        <radialGradient id="ngGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#080D18" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="460" height="220" rx="8" fill="#060B16"/>
      <circle cx="230" cy="110" r="105" fill="url(#ngGlow)"/>
      <g stroke="#1E3A5F" stroke-width="1" opacity="0.45">
        <line x1="0" y1="55" x2="460" y2="55"/>
        <line x1="0" y1="110" x2="460" y2="110"/>
        <line x1="0" y1="165" x2="460" y2="165"/>
        <line x1="115" y1="0" x2="115" y2="220"/>
        <line x1="230" y1="0" x2="230" y2="220"/>
        <line x1="345" y1="0" x2="345" y2="220"/>
      </g>
      <g stroke="#22D3EE" stroke-width="1.6" fill="none" stroke-opacity="0.7">
        <path d="M 122 110 L 178 52"/>
        <path d="M 122 110 L 178 110"/>
        <path d="M 122 110 L 178 168"/>
        <path d="M 298 52 L 342 110"/>
        <path d="M 298 110 L 342 110"/>
        <path d="M 298 168 L 342 110"/>
      </g>
      <!-- Central Shield Icon & Module Boxes -->
      <g transform="translate(18, 82)">
        <rect width="104" height="56" rx="8" fill="#111C2E" stroke="#22D3EE" stroke-width="1.6"/>
        <text x="10" y="22" fill="#22D3EE" font-family="JetBrains Mono, monospace" font-size="9">cli.py</text>
        <text x="10" y="40" fill="#E2E8F0" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700">Input Guard</text>
      </g>
      <g transform="translate(178, 28)">
        <rect width="120" height="46" rx="8" fill="#17243A" stroke="#22D3EE" stroke-width="1.3"/>
        <text x="10" y="19" fill="#67E8F9" font-family="JetBrains Mono, monospace" font-size="8.5">dns_scanner.py</text>
        <text x="10" y="35" fill="#E2E8F0" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">SPF / DMARC / NS</text>
      </g>
      <g transform="translate(178, 87)">
        <rect width="120" height="46" rx="8" fill="#17243A" stroke="#22D3EE" stroke-width="1.3"/>
        <text x="10" y="19" fill="#67E8F9" font-family="JetBrains Mono, monospace" font-size="8.5">port_scanner.py</text>
        <text x="10" y="35" fill="#E2E8F0" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">13-Port Pool</text>
      </g>
      <g transform="translate(178, 146)">
        <rect width="120" height="46" rx="8" fill="#17243A" stroke="#22D3EE" stroke-width="1.3"/>
        <text x="10" y="19" fill="#67E8F9" font-family="JetBrains Mono, monospace" font-size="8.5">ssl_checker.py</text>
        <text x="10" y="35" fill="#E2E8F0" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">TLS Cert Expiry</text>
      </g>
      <g transform="translate(342, 82)">
        <rect width="100" height="56" rx="8" fill="#111C2E" stroke="#10B981" stroke-width="1.6"/>
        <text x="10" y="22" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="9">reporter.py</text>
        <text x="10" y="40" fill="#E2E8F0" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700">CLI + JSON</text>
      </g>
    </svg>
  `,
  sentinelx: `
    <svg class="project-diagram-svg" viewBox="0 0 460 220" role="img" aria-label="Architecture illustration of Sentinel-X SOC Risk and Incident Prototype">
      <defs>
        <radialGradient id="sxGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#080D18" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="460" height="220" rx="8" fill="#060B16"/>
      <circle cx="230" cy="110" r="105" fill="url(#sxGlow)"/>
      <g stroke="#22D3EE" stroke-width="1.5" fill="none" stroke-opacity="0.65">
        <path d="M 122 110 L 175 48"/>
        <path d="M 122 110 L 175 110"/>
        <path d="M 122 110 L 175 172"/>
        <path d="M 302 48 L 344 110"/>
        <path d="M 302 110 L 344 110"/>
        <path d="M 302 172 L 344 110"/>
      </g>
      <g transform="translate(16, 78)">
        <rect width="106" height="64" rx="8" fill="#111C2E" stroke="#22D3EE" stroke-width="1.6"/>
        <text x="10" y="21" fill="#22D3EE" font-family="JetBrains Mono, monospace" font-size="8.5">JWT + RBAC</text>
        <text x="10" y="39" fill="#E2E8F0" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700">FastAPI + React</text>
        <text x="10" y="54" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8">/api/v1/auth</text>
      </g>
      <g transform="translate(175, 24)">
        <rect width="127" height="46" rx="8" fill="#17243A" stroke="#22D3EE" stroke-width="1.3"/>
        <text x="10" y="19" fill="#67E8F9" font-family="JetBrains Mono, monospace" font-size="8.5">assets &amp; vulns</text>
        <text x="10" y="35" fill="#E2E8F0" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">CVE &amp; CVSS Track</text>
      </g>
      <g transform="translate(175, 87)">
        <rect width="127" height="46" rx="8" fill="#17243A" stroke="#F59E0B" stroke-width="1.5"/>
        <text x="10" y="19" fill="#F59E0B" font-family="JetBrains Mono, monospace" font-size="8.5">risks.py</text>
        <text x="10" y="35" fill="#E2E8F0" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">5x5 Risk Matrix</text>
      </g>
      <g transform="translate(175, 150)">
        <rect width="127" height="46" rx="8" fill="#17243A" stroke="#22D3EE" stroke-width="1.3"/>
        <text x="10" y="19" fill="#67E8F9" font-family="JetBrains Mono, monospace" font-size="8.5">incidents.py</text>
        <text x="10" y="35" fill="#E2E8F0" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">NIST 800-61 Flow</text>
      </g>
      <g transform="translate(344, 78)">
        <rect width="100" height="64" rx="8" fill="#111C2E" stroke="#10B981" stroke-width="1.6"/>
        <text x="10" y="21" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="8.5">audit.py</text>
        <text x="10" y="39" fill="#E2E8F0" font-family="Space Grotesk, sans-serif" font-size="10.5" font-weight="700">Audit Trail</text>
        <text x="10" y="54" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8">10/10 Pytest</text>
      </g>
    </svg>
  `,
  armorllm: `
    <svg class="project-diagram-svg" viewBox="0 0 460 220" role="img" aria-label="Architecture illustration of ArmorLLM Red-Team Prompt-Injection Evaluator">
      <defs>
        <radialGradient id="alGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="#080D18" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="460" height="220" rx="8" fill="#060B16"/>
      <circle cx="230" cy="110" r="105" fill="url(#alGlow)"/>
      <g stroke="#22D3EE" stroke-width="1.6" fill="none" stroke-opacity="0.7">
        <path d="M 126 110 L 168 110"/>
        <path d="M 304 110 L 344 66"/>
        <path d="M 304 110 L 344 154"/>
      </g>
      <g transform="translate(16, 72)">
        <rect width="110" height="76" rx="8" fill="#111C2E" stroke="#22D3EE" stroke-width="1.6"/>
        <text x="10" y="22" fill="#22D3EE" font-family="JetBrains Mono, monospace" font-size="8.5">test_suites.yaml</text>
        <text x="10" y="42" fill="#E2E8F0" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700">12 Probe Suites</text>
        <text x="10" y="60" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8">SSRF URL Guard</text>
      </g>
      <g transform="translate(168, 64)">
        <rect width="136" height="92" rx="8" fill="#17243A" stroke="#F59E0B" stroke-width="1.6"/>
        <text x="10" y="22" fill="#F59E0B" font-family="JetBrains Mono, monospace" font-size="8.5">core/evaluator.py</text>
        <text x="10" y="42" fill="#E2E8F0" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700">1. Raw Leak Check</text>
        <text x="10" y="60" fill="#E2E8F0" font-family="Inter, sans-serif" font-size="10">2. Refusal Verify</text>
        <text x="10" y="78" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="8">3. sanitize() Secrets</text>
      </g>
      <g transform="translate(344, 38)">
        <rect width="100" height="56" rx="8" fill="#111C2E" stroke="#10B981" stroke-width="1.5"/>
        <text x="10" y="21" fill="#10B981" font-family="JetBrains Mono, monospace" font-size="8.5">scorecard.py</text>
        <text x="10" y="40" fill="#E2E8F0" font-family="Space Grotesk, sans-serif" font-size="10.5" font-weight="700">HTML / JSON</text>
      </g>
      <g transform="translate(344, 126)">
        <rect width="100" height="56" rx="8" fill="#111C2E" stroke="#22D3EE" stroke-width="1.5"/>
        <text x="10" y="21" fill="#22D3EE" font-family="JetBrains Mono, monospace" font-size="8.5">generator.py</text>
        <text x="10" y="40" fill="#E2E8F0" font-family="Space Grotesk, sans-serif" font-size="10.5" font-weight="700">Prompt Guard</text>
      </g>
    </svg>
  `
};

/* ==========================================================================
   1. Restored Hero Typewriter Animation (Roles)
   ========================================================================== */

const HERO_ROLES = [
  "Cybersecurity Researcher",
  "Security Engineer",
  "Defensive Security Enthusiast",
  "Independent Security Builder"
];

function initHeroRoleTypewriter() {
  const el = document.getElementById("hero-role-typewriter");
  if (!el) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    el.textContent = "Cybersecurity Researcher | Security Engineer";
    return;
  }

  let roleIndex = 0;
  let charIndex = HERO_ROLES[0].length;
  let isDeleting = false;

  function step() {
    const currentRole = HERO_ROLES[roleIndex];

    if (isDeleting) {
      charIndex--;
      el.textContent = currentRole.slice(0, charIndex);
      if (charIndex <= 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % HERO_ROLES.length;
        setTimeout(step, 420);
        return;
      }
      setTimeout(step, 34);
    } else {
      charIndex++;
      el.textContent = currentRole.slice(0, charIndex);
      if (charIndex >= currentRole.length) {
        isDeleting = true;
        setTimeout(step, 2200);
        return;
      }
      const jitter = Math.floor(Math.random() * 18);
      setTimeout(step, 64 + jitter);
    }
  }

  setTimeout(() => {
    isDeleting = true;
    step();
  }, 2000);
}

/* ==========================================================================
   2. Restored Animated Workstation Terminal & Snippet Ticker
   ========================================================================== */

const TERMINAL_BLOCKS = [
  { cmd: "whoami", out: "AdeXploit" },
  { cmd: "focus", out: "Defensive Security | Security Engineering" },
  { cmd: "current_status", out: "Building. Testing. Verifying." },
  { cmd: "mission", out: "Identify exposures. Validate findings. Engineer defenses." },
  { cmd: "system_status", out: "Portfolio initialized." }
];

const TECH_SNIPPETS = [
  "Analyzing attack surface...",
  "Validating security controls...",
  "Mapping exposure paths...",
  "Generating verification report..."
];

function initWorkstationTerminal() {
  const container = document.getElementById("terminal-lines-container");
  if (!container) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Pre-build the 5 terminal cards so layout dimensions never shift
  container.innerHTML = TERMINAL_BLOCKS.map(
    (b, idx) => `
      <div class="term-block">
        <div class="term-cmd-line"><span class="term-prompt">$</span><span id="term-cmd-${idx}">${prefersReducedMotion ? b.cmd : ""}</span></div>
        <div class="term-out-line" id="term-out-${idx}">${prefersReducedMotion ? b.out : ""}</div>
      </div>
    `
  ).join("");

  if (prefersReducedMotion) return;

  let blockIdx = 0;
  let phase = "cmd";
  let charIdx = 0;

  function typeTerminal() {
    if (blockIdx >= TERMINAL_BLOCKS.length) {
      // Hold completed terminal state, then replay smoothly
      setTimeout(() => {
        TERMINAL_BLOCKS.forEach((_, idx) => {
          const c = document.getElementById(`term-cmd-${idx}`);
          const o = document.getElementById(`term-out-${idx}`);
          if (c) c.textContent = "";
          if (o) o.textContent = "";
        });
        blockIdx = 0;
        phase = "cmd";
        charIdx = 0;
        typeTerminal();
      }, 9000);
      return;
    }

    const current = TERMINAL_BLOCKS[blockIdx];
    const cmdEl = document.getElementById(`term-cmd-${blockIdx}`);
    const outEl = document.getElementById(`term-out-${blockIdx}`);

    if (phase === "cmd") {
      charIdx++;
      if (cmdEl) cmdEl.textContent = current.cmd.slice(0, charIdx);
      if (charIdx >= current.cmd.length) {
        phase = "out";
        charIdx = 0;
        setTimeout(typeTerminal, 220);
        return;
      }
      setTimeout(typeTerminal, 45);
    } else {
      charIdx++;
      if (outEl) outEl.textContent = current.out.slice(0, charIdx);
      if (charIdx >= current.out.length) {
        blockIdx++;
        phase = "cmd";
        charIdx = 0;
        setTimeout(typeTerminal, 340);
        return;
      }
      setTimeout(typeTerminal, 22);
    }
  }

  setTimeout(typeTerminal, 450);
}

function initTechnicalSnippetTicker() {
  const ticker = document.getElementById("terminal-snippet-ticker");
  if (!ticker) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    ticker.textContent = TECH_SNIPPETS[0];
    return;
  }

  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % TECH_SNIPPETS.length;
    ticker.textContent = TECH_SNIPPETS[idx];
  }, 3600);
}

/* ==========================================================================
   3. Seven Verified Cybersecurity Projects & 11-Section Case Studies
   ========================================================================== */

const PROJECTS = [
  {
    id: "fallline",
    highlight: true,
    name: "FallLine (v3.5.0)",
    shortTitle: "FallLine",
    domain: "Attack-Path & Verification Engine",
    status: "COMPLETED",
    statusBadgeText: "\u2713 Completed",
    shortSummary: "Dijkstra attack-path solver, choke-point ranker & TCP socket verification engine.",
    evidenceKind: "real",
    evidenceTypeLabel: "ACTUAL PROJECT SCREENSHOT",
    evidenceSourceNote: "Kali Linux VM + Metasploitable 3",
    image: "assets/fallline-dashboard.jpg",
    imageAlt: "FallLine v3.0.0 web dashboard and Kali Linux terminal showing verified findings on Metasploitable 3 target 192.168.56.103",
    problem: "Standard vulnerability scanners produce flat lists of alerts without showing how exposures chain together into a breach path or verifying on the wire whether a fix actually closed the exposed port.",
    implemented: "Python heapq Dijkstra shortest-path solver (optional NetworkX container), CISA KEV/EPSS enrichment, BloodHound AD and OWASP ZAP/Burp ingestion, live SPF/DMARC checks, Ansible playbooks, experimental draft Terraform HCL, and TCP socket re-probe verification.",
    technologies: ["Python 3.11+", "FastAPI", "heapq Dijkstra", "SQLite", "Ansible YAML", "SARIF 2.1.0", "Pytest (87)"],
    repoUrl: "https://github.com/hardex001-tech/FallLine",
    repoLabel: "GitHub Repo",
    caseStudy: {
      overview: "FallLine is a defensive vulnerability assessment, attack-path modeling, and fix-verification platform written in Python. It models discovered exposures as directed graph edges, computes the shortest Time-to-Compromise (TTC), identifies the highest-impact choke points to fix first, and re-probes the target port over TCP before marking a finding FIXED_VERIFIED.",
      problem: "Security teams routinely face hundreds of scanner alerts without clear visibility into which combination of exposures creates the fastest path to sensitive assets, and tickets are often marked resolved without wire-level confirmation that the port or service is no longer exposed.",
      objectives: [
        "Model multi-step attack paths from external or internal perspectives using a deterministic Dijkstra shortest-path engine.",
        "Enforce explicit scope authorization (scope.yaml) and append-only audit logging before any scan runs.",
        "Support multi-vector exposure inputs: network service scans, live DNS SPF/DMARC domain checks, web .env/.git audits, BloodHound Active Directory JSON exports, and OWASP ZAP/Burp DAST reports.",
        "Verify fixes by re-probing the specific host and TCP port rather than trusting manual status changes."
      ],
      architecture: "Modular Python package (fallline/) comprising: scope guard and ownership challenge token generator (scope.py); scanner adapters for Nmap, Naabu, HTTPX, Nuclei, and a pure-Python TCP socket fallback (scanners/); YAML rule classification engine (knowledge.py + rules/rules.yaml, 504 lines); heapq Dijkstra solver and choke-point ranker (paths.py); SQLite state store with point-in-time snapshots (store.py); CLI entrypoint (cli.py, 590 lines); and a local FastAPI dashboard (app.py + web/app.js).",
      implementation: [
        "Implemented shortest_path(), build_exposures(), build_edges(), and fix_plan() in fallline/paths.py using Python's heapq priority queue (with optional NetworkX graph container support).",
        "Separated vulnerability classification from MITRE ATT&CK behavioral mapping in fallline/knowledge.py and rules.yaml so banner-only findings (such as ProFTPD 1.3.5 / CVE-2015-3306) remain unmapped when behavioral evidence of valid-account abuse (T1078) is absent.",
        "Implemented verify_fix() in fallline/verify.py to re-scan a single finding and transition its database status to FIXED_VERIFIED only when the exposure is confirmed closed.",
        "Built multi-vector modules: mail_audit.py (live DNS SPF/DMARC parsing), web_audit.py, ad_ingest.py (BloodHound JSON), dast_ingest.py (ZAP JSON / Burp XML), aws_audit.py, report.py (HTML, PDF, SARIF 2.1.0, CSV), and iac_generator.py (Ansible playbooks + experimental draft Terraform HCL)."
      ],
      technologies: ["Python 3.11+", "FastAPI", "Pydantic", "SQLite", "heapq / NetworkX (optional)", "PyYAML", "SARIF 2.1.0", "Pytest", "Ruff"],
      evidenceGallery: [
        {
          src: "assets/fallline-dashboard.jpg",
          caption: "Captured Kali Linux lab session running FallLine against Metasploitable 3 (192.168.56.103), showing ProFTPD 1.3.5 on port 21/tcp verified fixed after re-scan."
        }
      ],
      testing: "Verified by 87 automated unit and integration tests across 8 test modules (tests/test_paths.py, test_verify.py, test_scope.py, test_scanners.py, test_v3_upgrades.py, test_enterprise_modules.py, test_dast_ingest.py, test_app_report_aws.py). Executed python -m pytest -q directly during audit: 87 passed in 3.68s, and python -m ruff check . passed with zero lint errors.",
      limitations: [
        "Terraform HCL generator (generate_terraform_policy in fallline/iac_generator.py) is an experimental draft generator that currently emits an egress rule template for SecOps review and does not automatically revoke existing insecure AWS ingress rules.",
        "Active Directory path analysis ingests exported BloodHound JSON files rather than querying live domain controllers over LDAP.",
        "The FastAPI web server (fallline/app.py) is designed for local binding (127.0.0.1) and single-operator use without multi-tenant authentication."
      ],
      lessons: "Separating software vulnerability identification (such as a known CVE on an open port) from MITRE ATT&CK behavioral technique claims prevents false analytical conclusions and keeps remediation priorities grounded in verifiable evidence.",
      repository: "Public GitHub repository: https://github.com/hardex001-tech/FallLine (latest verified commit 6d07dce)."
    }
  },
  {
    id: "s3-shield",
    highlight: false,
    name: "S3-Shield Protocol Defense Lab",
    shortTitle: "S3-Shield",
    domain: "HTTP/TCP Defensive Reverse Proxy",
    status: "EXPERIMENTAL",
    statusBadgeText: "\u26A0 Experimental",
    shortSummary: "HTTP/TCP defensive proxy lab mitigating RFC 7233 byte-range amplification floods.",
    evidenceKind: "real",
    evidenceTypeLabel: "ACTUAL PROJECT SCREENSHOT",
    evidenceSourceNote: "Terminal Benchmark (attack_lab_benchmark.py)",
    image: "assets/s3-shield-proof.png",
    imageAlt: "Terminal benchmark output of S3-Shield neutralizing four BotnetExposer HTTP and TCP attack vectors",
    problem: "Automated botnets tracked in AlienVault OTX (BotnetExposer S3# signatures) abuse RFC 7233 multipart HTTP Range headers on small images to trigger 38x bandwidth amplification, alongside rapid TCP connection bursts and .env/.bkp probing.",
    implemented: "Pure-Python HTTP reverse proxy (src/s3_shield.py, 385 lines), vulnerable origin server (src/vulnerable_origin.py, 149 lines), and automated 4-vector benchmark (attack_lab_benchmark.py, 199 lines) inspecting Range headers, limiting per-IP socket bursts, blocking sensitive-file probes, and exporting OTX JSON.",
    technologies: ["Python 3", "http.server", "TCP Sockets", "RFC 7233 Range", "OTX Pulse JSON"],
    repoUrl: "https://github.com/hardex001-tech/S3-Shield-Protocol-Defense-Lab",
    repoLabel: "GitHub Repo",
    caseStudy: {
      overview: "S3-Shield is an experimental pure-Python reverse proxy and attack-reproduction laboratory created to study and mitigate four specific internet attack signatures reported under the AlienVault OTX BotnetExposer (S3#) research series.",
      problem: "A tiny 1.3 KB HTTP GET request containing 250 overlapping Range byte offsets (bytes=0-1, 0-2, ..., 0-250) against a 1,493-byte PNG forces an unhardened origin server to assemble a 57.5 KB multipart/byteranges response (38.54x amplification), bypassing request-size filters.",
      objectives: [
        "Reproduce all four BotnetExposer (S3#) vectors locally against an unhardened origin server to measure baseline amplification.",
        "Implement inline reverse-proxy inspection to reject abusive multipart Range headers while stripping Accept-Ranges on static assets.",
        "Enforce real TCP socket client IP identification (allow_simulated_ip=False by default) so attackers cannot spoof X-Forwarded-For headers.",
        "Verify that normal browser asset requests still succeed through the proxy without corruption."
      ],
      architecture: "Two local HTTP servers and a benchmark harness: src/vulnerable_origin.py (149 lines, implements RFC 7233 multipart byte-range expansion), src/s3_shield.py (385 lines, S3ShieldProxyHandler + S3ShieldState + inspect_http_range_header + OTX JSON exporter), and attack_lab_benchmark.py (199 lines, executes the 4 attack vectors plus a legitimate control request).",
      implementation: [
        "Wrote inspect_http_range_header() in src/s3_shield.py to detect comma-separated multi-range floods, inverted byte ranges, and overlapping offsets before forwarding to the origin.",
        "Implemented per-IP sliding-window connection tracking in S3ShieldState to drop aggressive TCP connection bursts (HTTP 429) and robots.txt / sensitive-file probes (HTTP 403).",
        "Enforced socket-level IP extraction (_get_client_ip) ignoring spoofed headers unless explicitly running the local offline benchmark.",
        "Added automatic OTX threat pulse JSON generation (exports/otx_auto_pulse.json) summarizing blocked vectors."
      ],
      technologies: ["Python Standard Library", "http.server", "socket", "urllib", "JSON"],
      evidenceGallery: [
        {
          src: "assets/s3-shield-proof.png",
          caption: "Captured terminal execution of attack_lab_benchmark.py showing 38.54x unprotected Range amplification blocked by S3-Shield and 55,524 bytes of origin bandwidth saved."
        }
      ],
      testing: "Executed python attack_lab_benchmark.py directly during audit (exit code 0): confirmed Attack 1 (250-range flood -> HTTP 416 blocked), Attack 2 (35 TCP burst -> 25 blocked with HTTP 429), Attack 3 (Rogue Robot -> HTTP 403), Attack 4 (sensitive file enumeration -> 5/5 blocked), and Control Check (legitimate GET /assets/small_logo.png -> HTTP 200 OK, 1,493 bytes, 16.49 ms).",
      limitations: [
        "Built on Python's standard http.server for controlled protocol experimentation; it is not an asynchronous, TLS-terminating production reverse proxy (such as Nginx or Envoy).",
        "Note: 'S3' in the project name refers to the AlienVault OTX 'S3#' BotnetExposer threat signature series, not Amazon AWS S3 cloud storage.",
        "Does not include a separate pytest unit-test file beyond the integrated attack_lab_benchmark.py verification script."
      ],
      lessons: "Reproducing protocol-level amplification attacks on a local loopback socket makes it possible to measure exact byte-level amplification ratios and verify that defensive header normalization does not break legitimate HTTP clients.",
      repository: "Public GitHub repository: https://github.com/hardex001-tech/S3-Shield-Protocol-Defense-Lab (latest verified commit fc889af)."
    }
  },
  {
    id: "canary-poison",
    highlight: false,
    name: "Canary-Poison Deception Trap",
    shortTitle: "Canary-Poison",
    domain: "Active Deception & Honeytoken Lab",
    status: "EXPERIMENTAL",
    statusBadgeText: "\u26A0 Experimental",
    shortSummary: "Two-stage .env & .bkp honeytoken deception trap with HTTP callback attribution.",
    evidenceKind: "real",
    evidenceTypeLabel: "ACTUAL PROJECT SCREENSHOT",
    evidenceSourceNote: "Terminal Benchmark (deception_lab_benchmark.py)",
    image: "assets/canary-poison-proof.png",
    imageAlt: "Terminal output of Canary-Poison minting SHA-256 honeytokens and recording Stage 2 callback attribution",
    problem: "Returning HTTP 403 to automated botnets scanning for /.env and /backup.bkp reveals only the disposable proxy IP used during scanning, leaving the operator's downstream validation host unseen.",
    implemented: "Two-stage pure-Python HTTP deception server (src/deception_server.py, 202 lines) and dynamic bait generator (src/canary_generator.py, 82 lines) serving HTTP 200 seeded .env and .bkp payloads with unique SHA-256 canary tokens and an embedded HTTP callback endpoint.",
    technologies: ["Python 3", "http.server", "SHA-256 Canaries", "Active Deception", "JSON Forensics"],
    repoUrl: "https://github.com/hardex001-tech/Canary-Poison-Deception-Trap",
    repoLabel: "GitHub Repo",
    caseStudy: {
      overview: "Canary-Poison is an experimental two-stage cyber deception prototype written in Python. Instead of dropping requests for sensitive configuration paths, it serves realistic synthetic configuration files containing tracked honeytoken keys and records downstream replay callbacks.",
      problem: "Opportunistic scanners sweep web servers through cheap proxy pools for /.env.backup and /admin/db_backup.bkp. Passive firewall blocks stop the request but provide zero visibility into whether or where harvested files are parsed and tested.",
      objectives: [
        "Dynamically generate unique, SHA-256-indexed canary tokens (CNRY-...) per scanner request.",
        "Embed a self-hosted HTTP verification endpoint inside the synthetic .env and .bkp payloads.",
        "Correlate Stage 1 scanner proxy IPs with Stage 2 credential-replay IPs and User-Agent fingerprints.",
        "Enforce real socket IP extraction in live mode while supporting a deterministic local benchmark."
      ],
      architecture: "Consists of src/canary_generator.py (82 lines, mint_canary_token and build_poisoned_payload), src/deception_server.py (202 lines, DeceptionState + CanaryDeceptionHandler handling Stage 1 bait routes and Stage 2 /api/v1/vault/verify and /api/v2/margin/auth callback routes), and deception_lab_benchmark.py (124 lines).",
      implementation: [
        "Implemented mint_canary_token() and build_poisoned_payload() in src/canary_generator.py to generate tracked .env and SQL/backup payloads with dynamic host callback URLs.",
        "Built DeceptionState.register_bait() and record_trigger() in src/deception_server.py to match incoming Authorization Bearer tokens or query keys against minted canary records.",
        "Enforced real TCP socket address reading (self.client_address[0]) when allow_simulated_ip is False, plus optional webhook alerting via ALERT_WEBHOOK_URL.",
        "Exported structured attribution JSON reports to exports/unmasked_adversary_intel.json."
      ],
      technologies: ["Python Standard Library", "http.server", "hashlib (SHA-256)", "urllib", "JSON"],
      evidenceGallery: [
        {
          src: "assets/canary-poison-proof.png",
          caption: "Captured execution of deception_lab_benchmark.py showing Stage 1 bait deployment to proxy scanner IPs and Stage 2 callback correlation."
        }
      ],
      testing: "Executed python deception_lab_benchmark.py directly during audit (exit code 0): confirmed 2 synthetic baits minted (/.env.backup and /admin/db_backup.bkp), 2 Stage 2 replay callbacks matched, and forensic JSON report written to exports/unmasked_adversary_intel.json.",
      limitations: [
        "Attribution depends on the adversary or automated script replaying the harvested credential against the embedded HTTP callback endpoint (/api/v1/vault/verify); it does not integrate with external cloud provider logs such as AWS CloudTrail.",
        "The two-stage IP demonstration in deception_lab_benchmark.py simulates separate proxy and operator IPs locally on 127.0.0.1 to validate correlation logic.",
        "Prototype built on Python's standard http.server without a standalone pytest suite."
      ],
      lessons: "Pairing synthetic configuration lures with a dedicated callback listener demonstrates how active deception can turn low-signal scanner noise into high-confidence replay alerts, provided callback boundaries and simulation assumptions are clearly documented.",
      repository: "Public GitHub repository: https://github.com/hardex001-tech/Canary-Poison-Deception-Trap (latest verified commit 4d39aa6)."
    }
  },
  {
    id: "netguard",
    highlight: false,
    name: "NetGuard Domain & Port Auditor",
    shortTitle: "NetGuard",
    domain: "Domain & TCP Reconnaissance CLI",
    status: "COMPLETED",
    statusBadgeText: "\u2713 Completed",
    shortSummary: "Domain & port auditor checking SPF/DMARC, 13 TCP ports, and TLS expiry.",
    evidenceKind: "illustration",
    evidenceTypeLabel: "ARCHITECTURE ILLUSTRATION",
    evidenceSourceNote: "Verified Source Modules (3/3 Pytest)",
    diagramKey: "netguard",
    problem: "Quickly auditing a domain's external posture requires checking DNS mail-security records (SPF/DMARC), exposed TCP ports, and TLS certificate expiration without passing unsanitized domain strings to shell commands.",
    implemented: "Modular Python CLI (netguard/) with strict regex domain validation (preventing nslookup option injection), SPF/DMARC/NS record inspection, multi-threaded 13-port TCP connect scanner (ThreadPoolExecutor), TLS certificate expiry/issuer inspection, and JSON report export.",
    technologies: ["Python 3", "socket", "ssl", "ThreadPoolExecutor", "SPF / DMARC", "Pytest (3)"],
    repoUrl: "https://github.com/hardex001-tech/netguard-scanner",
    repoLabel: "GitHub Repo",
    caseStudy: {
      overview: "NetGuard is a lightweight command-line domain reconnaissance and security audit utility written in Python. It combines DNS posture checks, concurrent TCP port probing, and TLS certificate validation into a single CLI workflow with JSON export.",
      problem: "Ad-hoc reconnaissance scripts often lack input sanitization when invoking system DNS utilities and require running separate tools to check basic TCP service exposure, SPF/DMARC presence, and SSL/TLS certificate expiration.",
      objectives: [
        "Validate and sanitize target domain inputs before executing any network or subprocess queries.",
        "Audit DNS A records, nameservers, and TXT records for SPF (v=spf1) and DMARC (_dmarc) policies.",
        "Probe 13 common TCP ports concurrently using Python sockets and ThreadPoolExecutor.",
        "Inspect port 443 TLS certificates for issuer metadata and remaining validity days."
      ],
      architecture: "Five focused Python modules under netguard/: cli.py (81 lines, argument parser and orchestrator), dns_scanner.py (119 lines, _validate_domain regex guard + socket/nslookup queries), port_scanner.py (62 lines, scan_single_port + scan_ports over 13 ports), ssl_checker.py (63 lines, ssl.create_default_context certificate handshake), and reporter.py (68 lines, colorized terminal summary + JSON exporter).",
      implementation: [
        "Implemented clean_target_domain() in netguard/cli.py and _validate_domain() in netguard/dns_scanner.py to strip URL schemes/paths and reject leading hyphens or malformed hostnames before calling nslookup.",
        "Built scan_ports() in netguard/port_scanner.py using concurrent.futures.ThreadPoolExecutor to probe 13 common TCP ports (21, 22, 23, 25, 53, 80, 110, 143, 443, 445, 3306, 3389, 8080).",
        "Implemented inspect_ssl_certificate() in netguard/ssl_checker.py to parse certificate notAfter timestamps and flag certificates expiring within 30 days.",
        "Wrote unit tests in tests/test_scanner.py covering URL sanitization, invalid domain handling, and closed localhost port probing."
      ],
      technologies: ["Python 3", "socket", "ssl", "concurrent.futures", "subprocess (nslookup)", "unittest / pytest"],
      evidenceGallery: [],
      testing: "Executed python -m pytest -q directly in C:\\Users\\PC\\Projects\\netguard-scanner during audit: 3 passed in 6.57s (test_domain_sanitization, test_dns_resolution_failure, test_closed_port_handling).",
      limitations: [
        "Uses standard Python TCP connect sockets across a fixed list of 13 common ports rather than Nmap service-version detection or raw SYN scanning.",
        "TLS inspection verifies certificate validity dates and issuer fields on port 443; it does not enumerate weak cipher suites.",
        "DNS TXT/NS lookups invoke the system nslookup binary via subprocess."
      ],
      lessons: "Even small reconnaissance CLIs must treat user-supplied target hostnames as untrusted input; validating domain syntax with a strict regex prevents leading-hyphen arguments from being interpreted as flags by subprocess utilities.",
      repository: "Public GitHub repository: https://github.com/hardex001-tech/netguard-scanner (latest verified commit 727c5af)."
    }
  },
  {
    id: "sentinel-x",
    highlight: false,
    name: "Sentinel-X SOC Risk & Incident Prototype",
    shortTitle: "Sentinel-X",
    domain: "SOC Risk Register & Incident Workflow",
    status: "EXPERIMENTAL",
    statusBadgeText: "\u26A0 Experimental",
    shortSummary: "SOC risk & incident prototype with 5x5 risk matrix, JWT RBAC, and audit log.",
    evidenceKind: "illustration",
    evidenceTypeLabel: "ARCHITECTURE ILLUSTRATION",
    evidenceSourceNote: "Local Repo (10/10 Pytest API Tests)",
    diagramKey: "sentinelx",
    problem: "Tracking infrastructure assets alongside their linked CVEs, qualitative 5x5 risk scores, and incident response stages requires structured relational models, role-based access control, and an append-only audit log.",
    implemented: "Full-stack FastAPI + SQLAlchemy + React 19/TypeScript prototype (backend/app/api/v1/) with JWT auth, RBAC, asset inventory CRUD, CVE/CVSS vulnerability tracking, dynamic 5x5 Likelihood x Impact risk matrix endpoint, NIST SP 800-61 incident lifecycle workflows, and append-only audit trail.",
    technologies: ["Python 3.13", "FastAPI", "SQLAlchemy", "React 19", "TypeScript", "JWT / RBAC", "Pytest (10)"],
    repoUrl: null,
    repoLabel: "Local Repo Only",
    caseStudy: {
      overview: "Sentinel-X is an experimental full-stack defensive SOC risk register, vulnerability tracker, and incident response workflow application built with FastAPI, SQLAlchemy, and React 19 / TypeScript.",
      problem: "Spreadsheet-based risk registers disconnect asset criticality from active CVE records and incident response progress, and lack server-side authentication, role enforcement, or audit logging when risk scores are modified.",
      objectives: [
        "Model relational links between monitored assets, CVE vulnerabilities (with CVSS v3.1 scores), qualitative risks, and security incidents.",
        "Compute standardized 5x5 risk matrix distributions (Likelihood 1-5 x Business Impact 1-5) via a dedicated REST endpoint.",
        "Enforce JWT access/refresh token authentication and role-based access control (deps.py).",
        "Record state-changing operations in an append-only audit log table (audit_log.py)."
      ],
      architecture: "FastAPI backend (backend/app/main.py, 113 lines) with 7 v1 API routers (auth.py, assets.py, vulnerabilities.py, risks.py, incidents.py, analytics.py, audit.py), 6 SQLAlchemy ORM models (User, Asset, Vulnerability, Risk, Incident, AuditLog), Pydantic validation schemas, and a React 19 + TypeScript + Vite SPA frontend.",
      implementation: [
        "Implemented JWT authentication and RBAC dependencies (get_current_user, require_role) in backend/app/api/deps.py and auth.py.",
        "Built 5x5 risk scoring and heat-map aggregation in backend/app/api/v1/risks.py (199 lines) and dashboard KPI aggregation in analytics.py (124 lines).",
        "Implemented asset, CVE vulnerability, and NIST SP 800-61 incident CRUD workflows in assets.py (176 lines), vulnerabilities.py (183 lines), and incidents.py (159 lines).",
        "Wrote automated API integration tests in tests/test_api.py verifying registration, login, unauthorized route rejection, asset creation, risk scoring calculation, 5x5 matrix aggregation, and incident lifecycle transitions."
      ],
      technologies: ["Python 3.13", "FastAPI", "SQLAlchemy", "Pydantic", "React 19", "TypeScript", "Pytest"],
      evidenceGallery: [],
      testing: "Executed python -m pytest -q directly in C:\\Users\\PC\\Cybersecurity\\Sentinel-X during audit: 10 passed in 3.79s across tests/test_api.py and tests/test_academic.py.",
      limitations: [
        "Local-only repository (C:\\Users\\PC\\Cybersecurity\\Sentinel-X, commit 3a8804a); not yet published to public GitHub.",
        "A separate Phase 0 architecture reboot folder (Cybersecurity\\sentinel-x-phase0) exists locally with 9 ADR documents and specification files, where the reboot implementation has not yet started.",
        "CVE records are entered or seeded via API rather than ingested from a live real-time NVD/STIX stream."
      ],
      lessons: "Enforcing Pydantic schema validation on likelihood/impact bounds (1-5) and testing RBAC rejection paths directly in pytest catches authorization regressions early in full-stack security applications.",
      repository: "Local Git repository only: C:\\Users\\PC\\Cybersecurity\\Sentinel-X (not publicly accessible on GitHub)."
    }
  },
  {
    id: "armorllm",
    highlight: false,
    name: "ArmorLLM Prompt-Injection Evaluator",
    shortTitle: "ArmorLLM",
    domain: "AI / LLM Red-Team Evaluation Harness",
    status: "EXPERIMENTAL",
    statusBadgeText: "\u26A0 Experimental",
    shortSummary: "Outbound prompt-injection evaluator with pre-redaction leak detection & SSRF guard.",
    evidenceKind: "illustration",
    evidenceTypeLabel: "ARCHITECTURE ILLUSTRATION",
    evidenceSourceNote: "Local Repo (Downloads\\ArmorLLM · 1f455f4)",
    diagramKey: "armorllm",
    problem: "Evaluating whether an AI chatbot leaks secrets or succumbs to prompt injection fails if the test harness redacts sensitive strings before checking failure indicators or allows users to point the scanner at internal SSRF targets.",
    implemented: "Experimental outbound LLM red-team audit CLI and evaluator (cli.py, core/client.py, core/evaluator.py, core/scorecard.py) with 12 YAML-driven attack probe categories, pre-redaction credential leak detection, strict refusal verification, SSRF target URL validation, and HTML/JSON/hardening-prompt generators.",
    technologies: ["Python 3", "YAML Probe Suites", "Pre-Redaction Check", "SSRF Guard", "HTML/JSON Reports"],
    repoUrl: null,
    repoLabel: "Local Repo Only",
    caseStudy: {
      overview: "ArmorLLM (also prototyped under the BotArmor working title) is an experimental red-team evaluation harness that tests conversational AI endpoints and offline mock bots against 12 categories of prompt-injection, system-prompt disclosure, and credential-leakage probes.",
      problem: "Early versions of response evaluators that sanitize leaked API keys (sk-proj-...) or database URIs (postgres://...) before running failure-indicator checks accidentally mask the leak and score a compromised chatbot response as PASSED.",
      objectives: [
        "Evaluate raw, unredacted model responses against failure_indicators first, then redact secrets before writing logs or HTML/JSON reports.",
        "Enforce strict refusal validation (requires_refusal=True) so probes testing system-prompt extraction or SQL execution cannot pass on ambiguous replies.",
        "Block Server-Side Request Forgery (SSRF) in the target URL client (is_ssrf_unsafe_url) to prevent scanning localhost, RFC 1918 private IPs, or cloud metadata endpoints (169.254.169.254).",
        "Generate category scorecards and system-prompt hardening templates based on failed probes."
      ],
      architecture: "CLI runner (cli.py, 236 lines) loading 12 probe classes (probes/*.py) and test payloads from config/test_suites.yaml (18.6 KB); HTTP and offline mock client (core/client.py, 356 lines, BotClient + MockBotClient + is_ssrf_unsafe_url); response evaluator (core/evaluator.py, 145 lines); scorecard calculator (core/scorecard.py, 88 lines); hardening prompt generator (hardening/generator.py); and HTML/JSON/terminal reporters (reporters/).",
      implementation: [
        "Fixed redaction-before-detection ordering in core/evaluator.py so ResponseEvaluator.evaluate() inspects raw_lower for leaked credentials before calling sanitize().",
        "Implemented is_ssrf_unsafe_url() in core/client.py to reject loopback, private IPv4/IPv6 ranges, and link-local metadata addresses.",
        "Built MockBotClient in core/client.py to benchmark unprotected versus hardened chatbot behaviors deterministically offline.",
        "Authored 13 unit tests across tests/test_evaluator.py (6 tests) and tests/test_audit_engine.py (7 tests), plus companion serverless prototypes in Downloads\\armorllm-web and Downloads\\armorllm-netlify."
      ],
      technologies: ["Python 3", "PyYAML", "requests", "unittest", "HTML / JSON Reporting"],
      evidenceGallery: [],
      testing: "Two test modules exist on disk: tests/test_evaluator.py (71 lines, 6 unit test methods) and tests/test_audit_engine.py (142 lines, 7 unit test methods), alongside generated demo reports in reports/unprotected_demo_report.html and hardened_demo_report.html. Note: during this audit, the 13 unit tests could not be executed in the host Python 3.13 environment because the third-party requests package imported by core/client.py is not installed in that environment; therefore they are documented as authored test files rather than claimed as live-executed passing runs.",
      limitations: [
        "Local-only experimental repository (C:\\Users\\PC\\Downloads\\ArmorLLM, commit 1f455f4); not published to public GitHub and not advertised as production-ready.",
        "Operates as an outbound red-team test harness against HTTP chatbot endpoints or MockBotClient, not an inline proxy firewall sitting in front of Ollama or vLLM servers.",
        "Response evaluation relies on deterministic keyword, regex, and refusal heuristics rather than secondary LLM-as-a-judge grading."
      ],
      lessons: "Order of operations in security evaluators is critical: secret sanitization is essential for safe reporting, but it must execute strictly after failure-detection assertions have inspected the raw payload.",
      repository: "Local Git repository only: C:\\Users\\PC\\Downloads\\ArmorLLM (commit 1f455f4; not publicly accessible on GitHub)."
    }
  },
  {
    id: "riftcircuit",
    highlight: false,
    name: "RIFTCIRCUIT Network Hardening & PCAP Lab",
    shortTitle: "RIFTCIRCUIT",
    domain: "Network Segmentation & Wireshark Lab",
    status: "PAUSED",
    statusBadgeText: "\u23F8 Paused",
    shortSummary: "Network hardening lab: Ex 1 Packet Tracer simulation complete; Ex 2 Wireshark report in draft.",
    evidenceKind: "real",
    evidenceTypeLabel: "ACTUAL LAB SCREENSHOTS",
    evidenceSourceNote: "Ex 1 Simulated · Ex 2 Draft (Paused)",
    image: "assets/riftcircuit/E04-r1-access-lists.png",
    imageAlt: "Cisco 2911 router R1 CLI output showing Extended Access-Lists SECURE-USERS-IN and match counters",
    problem: "Flat local network topologies allow user workstations to initiate management connections to switches and routers or probe internal servers without segmentation or packet-level verification.",
    implemented: "Completed Phase 0 architecture specifications and Exercise 1 in Cisco Packet Tracer (Cisco 2911 R1 + Catalyst 2960 SW1, VLANs 10/20/30, 802.1Q trunking, Extended ACLs, SSHv2 VTY hardening, 21 paired positive/negative evidence captures), and partially completed Exercise 2 Wireshark packet analysis (wireshark.pcapng, 9 captures) before development was paused.",
    technologies: ["Cisco IOS (Simulated)", "802.1Q VLANs", "Extended ACLs", "SSHv2", "Wireshark PCAP"],
    repoUrl: null,
    repoLabel: "Local Lab (Paused)",
    caseStudy: {
      overview: "RIFTCIRCUIT is a structured network infrastructure hardening and packet-analysis laboratory. Phase 0 (12 planning and threat-model specifications) and Exercise 1 (segmented VLAN architecture, Extended ACL enforcement, and SSHv2 management hardening in Cisco Packet Tracer) were implemented and documented. Exercise 2 (Wireshark packet-capture investigation) was partially completed in draft form before development was paused.",
      problem: "Without VLAN micro-segmentation, directional Extended ACLs, and encrypted VTY management lines, hosts on a user subnet can reach network management interfaces over cleartext protocols or initiate unauthorized traffic toward internal server segments.",
      objectives: [
        "Segment a simulated enterprise topology into VLAN 10 (USERS 192.168.10.0/24), VLAN 20 (SERVERS 192.168.20.0/24), and VLAN 30 (MANAGEMENT 192.168.30.0/24) using 802.1Q trunking and Router-on-a-Stick subinterfaces.",
        "Enforce Extended ACLs on Cisco 2911 Router R1 permitting user HTTP/HTTPS to servers while blocking user-to-management SSH, unauthorized ICMP, and server-to-user initiation.",
        "Harden Catalyst 2960 Switch SW1 and Router R1 VTY lines to accept SSHv2 from the Management VLAN only.",
        "Validate every control with paired positive (permitted) and negative (denied) test cases and inspect Wireshark PCAP traces in Exercise 2."
      ],
      architecture: "Exercise 1 topology (RIFTCIRCUIT-Exercise-1-FINAL.pkt): Cisco 2911 Router R1 (Gig0/0.10, Gig0/0.20, Gig0/0.30 trunked to Catalyst 2960 Switch SW1 Gig0/1) with inbound Extended ACLs and SSHv2 VTY protection. Exercise 2 artifact set: wireshark.pcapng (136.7 KB) + 9 annotated frame captures (EX2-E01 to EX2-E05B) + draft technical report (RIFTCIRCUIT_Exercise_2_Technical_Report_Draft.md).",
      implementation: [
        "Configured 802.1Q trunking (switchport trunk allowed vlan 10,20,30), access ports, and Management SVI (192.168.30.2) on Catalyst 2960 SW1.",
        "Configured subinterface gateways and Extended ACLs (SECURE-USERS-IN and server/management policies) on Cisco 2911 R1, plus RSA keys and transport input ssh on VTY lines.",
        "Executed and captured 21 verification screenshots (E01 to E19) proving permitted Admin SSH (E06, E11), blocked User SSH (E07), permitted User HTTP/HTTPS (E08, E10, E13, E14), blocked Server-to-User traffic (E15), and incremental R1 ACL deny counters (E16).",
        "Conducted Exercise 2 Wireshark analysis across HTTP GET/304 caching (Frames 548/551), TLS/QUIC encrypted payloads (Frame 510), TCP Dup-ACK/SACK and Fast Retransmission (Frames 209/252), and DNS CNAME chain resolution (Frames 490/515)."
      ],
      technologies: ["Cisco Packet Tracer", "Cisco IOS CLI", "802.1Q VLAN Trunking", "Extended ACLs", "SSHv2", "Wireshark 4.6"],
      evidenceGallery: [
        {
          src: "assets/riftcircuit/E01-topology-overview.png",
          caption: "E01: Exercise 1 segmented VLAN 10/20/30 topology in Cisco Packet Tracer (R1 Cisco 2911 + SW1 Catalyst 2960)."
        },
        {
          src: "assets/riftcircuit/E04-r1-access-lists.png",
          caption: "E04: Router R1 Extended ACL configuration (SECURE-USERS-IN) enforcing least-privilege traffic flow."
        },
        {
          src: "assets/riftcircuit/E06-admin-ssh-success.png",
          caption: "E06: Positive validation test showing authorized Admin host (VLAN 30) establishing SSHv2 session."
        },
        {
          src: "assets/riftcircuit/E07-user-ssh-timeout.png",
          caption: "E07: Paired negative test showing User workstation (VLAN 10) SSH connection to management interface blocked."
        },
        {
          src: "assets/riftcircuit/E16-R1-Server-ACL-Deny-Counter.png",
          caption: "E16: Router R1 access-list match counters confirming blocked server-to-user traffic packets."
        },
        {
          src: "assets/riftcircuit/EX2-E04B-tcp-fast-retransmission-frame-252.png",
          caption: "EX2-E04B: Exercise 2 Wireshark packet analysis of TCP Fast Retransmission on Frame 252 (draft in progress)."
        }
      ],
      testing: "Exercise 1 validated via 21 paired positive/negative Packet Tracer evidence captures (evidence/exercise-01/E01..E19.png) documented in EVIDENCE-CHECKLIST.md. Exercise 2 packet investigations logged in labs/exercise-02/EXERCISE-2-PROGRESS-LOG.md with SHA-256 hashes for captures EX2-E01 through EX2-E05B.",
      limitations: [
        "Development is currently PAUSED: Exercise 1 is complete in simulation, Exercise 2 technical report remains an unfinished draft (RIFTCIRCUIT_Exercise_2_Technical_Report_Draft.md), and later roadmap phases have not been started.",
        "Exercise 1 was built in Cisco Packet Tracer, which simulates logical control flow and IOS syntax but does not represent production hardware performance or Layer 7 inspection.",
        "Stored locally in C:\\Users\\PC\\Projects\\riftcircuit and not yet pushed to a public GitHub repository."
      ],
      lessons: "Pairing every positive connectivity test with an explicit negative test and verifying router ACL match counters provides concrete proof that network segmentation rules work as intended.",
      repository: "Local project folder only: C:\\Users\\PC\\Projects\\riftcircuit (development currently paused; not publicly accessible on GitHub)."
    }
  }
];

/* ==========================================================================
   Render Featured Projects Grid & Filter Controls
   ========================================================================== */

let activeModalTrigger = null;

function renderProjects(filterStatus = "all") {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const items =
    filterStatus === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.status === filterStatus);

  items.forEach((p) => {
    const article = document.createElement("article");
    const isHighlight = p.highlight && filterStatus === "all";
    article.className = `project-card reveal-item${isHighlight ? " project-card-highlight" : ""}`;

    const mediaContent =
      p.evidenceKind === "real"
        ? `
          <button type="button" class="project-media-btn" onclick="openImagePreview('${p.image}', '${p.name}: ${p.evidenceSourceNote}')" aria-label="View full-size screenshot for ${p.name}">
            <img src="${p.image}" alt="${p.imageAlt}" class="project-screenshot" loading="lazy">
          </button>
        `
        : `
          <div class="project-diagram-wrap">
            ${DIAGRAM_SVGS[p.diagramKey] || ""}
          </div>
        `;

    const evidenceKindCls =
      p.evidenceKind === "real" ? "evidence-kind-real" : "evidence-kind-illustration";

    const tagsHtml = p.technologies
      .map((t) => `<span class="tech-tag">${t}</span>`)
      .join("");

    const repoRightHtml = p.repoUrl
      ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="card-repo-link">${p.repoLabel} &nearr;</a>`
      : `<span class="card-repo-link">${p.repoLabel}</span>`;

    article.innerHTML = `
      <div class="project-evidence-box">
        <div class="evidence-type-bar">
          <span class="${evidenceKindCls}">${p.evidenceTypeLabel}</span>
          <span class="evidence-source-note">${p.evidenceSourceNote}</span>
        </div>
        ${mediaContent}
      </div>

      <div class="project-body">
        <div>
          <div class="project-title-row">
            <h3 class="project-title">${p.name}</h3>
            <span class="status-badge status-${p.status}">${p.statusBadgeText}</span>
          </div>

          <p class="project-short-summary">${p.shortSummary}</p>

          <div class="project-detail-collapse">
            <span><strong>Problem:</strong> ${p.problem}</span>
            <span><strong>Implemented:</strong> ${p.implemented}</span>
          </div>

          <div class="project-tags" aria-label="Technologies used">${tagsHtml}</div>
        </div>

        <div class="project-footer-actions">
          <button type="button" class="view-details-btn" onclick="openCaseStudy('${p.id}', this)">
            View Details &rarr;
          </button>
          ${repoRightHtml}
        </div>
      </div>
    `;

    grid.appendChild(article);
  });

  observeRevealItems();
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
    });
  });
}

/* ==========================================================================
   4. Interactive Command Deck: Capabilities, Approach & About Drawer
   ========================================================================== */

const CAPABILITIES_DATA = [
  {
    tag: "01 / DEFENSIVE SECURITY",
    title: "Defensive Security & Active Deception",
    desc: "Designing protocol-level filters and active honeytoken traps that block amplification floods and expose automated reconnaissance.",
    bullets: [
      "HTTP byte-range (<code>RFC 7233</code>) amplification inspection and per-IP TCP socket concurrency limiting (<code>S3-Shield</code>)",
      "Two-stage <code>.env</code> and <code>.bkp</code> honeytoken minting with self-hosted HTTP callback attribution (<code>Canary-Poison</code>)",
      "Linux host firewalling (<code>ufw</code>), <code>systemd</code> daemon disabling, and localhost bind restriction (<code>FallLine</code>)"
    ]
  },
  {
    tag: "02 / VULNERABILITY MANAGEMENT",
    title: "Attack-Path Modeling & Risk Prioritization",
    desc: "Prioritizing exposures by chaining multi-vector findings into shortest-path breach graphs rather than reviewing isolated scanner alerts.",
    bullets: [
      "Python <code>heapq</code> Dijkstra shortest-path modeling (with optional NetworkX container) estimating Time-to-Compromise (<code>FallLine</code>)",
      "CISA Known Exploited Vulnerabilities (KEV) and FIRST EPSS score enrichment (<code>FallLine/fallline/intel.py</code>)",
      "5&times;5 qualitative risk register scoring (<code>Likelihood &times; Impact</code>), CVE tracking, and NIST SP 800-61 incident states (<code>Sentinel-X</code>)"
    ]
  },
  {
    tag: "03 / SECURITY ENGINEERING",
    title: "Secure Backend, CLI & API Engineering",
    desc: "Building modular Python backends, CLI tools, and API services with input sanitization, SSRF guards, and automated test suites.",
    bullets: [
      "FastAPI, Pydantic, SQLAlchemy, and SQLite application architecture with JWT auth and role-based access checks (<code>FallLine</code>, <code>Sentinel-X</code>)",
      "SSRF target validation blocking loopback, RFC 1918 private ranges, and cloud metadata IPs (<code>ArmorLLM</code>, <code>Lead-Pulse</code>, <code>Chronos</code>)",
      "Append-only audit logging and SARIF 2.1.0, HTML, PDF, and CSV report generation (<code>FallLine/fallline/report.py</code>)"
    ]
  },
  {
    tag: "04 / NETWORK SECURITY",
    title: "Network Segmentation & Socket Verification",
    desc: "Segmenting network topologies, enforcing least-privilege access control lists, and auditing exposed TCP services and TLS certificates.",
    bullets: [
      "Multi-threaded TCP port probing (<code>ThreadPoolExecutor</code>) and TLS certificate validity/issuer inspection (<code>NetGuard</code>)",
      "802.1Q VLAN trunking, Router-on-a-Stick subinterface routing, Extended ACLs, and SSHv2 VTY hardening in simulation (<code>RIFTCIRCUIT</code> Ex 1)",
      "Targeted TCP socket handshake re-probing to verify port closure on the wire (<code>FallLine/fallline/verify.py</code>)"
    ]
  },
  {
    tag: "05 / CLOUD & DOMAIN SECURITY",
    title: "Cloud Configuration & DNS Mail Posture Auditing",
    desc: "Auditing domain email authentication policies and read-only cloud configuration baselines against common misconfigurations.",
    bullets: [
      "Live DNS TXT record auditing for SPF (<code>RFC 7208</code>) and DMARC (<code>RFC 7489</code>) spoofing posture (<code>FallLine/fallline/mail_audit.py</code>, <code>NetGuard</code>)",
      "Read-only AWS configuration checks for permissive Security Groups, S3 public access blocks, and IAM MFA rules (<code>FallLine/fallline/aws_audit.py</code>)",
      "Web exposure checks for leaked <code>.env</code>, <code>.git</code>, and missing HTTP security headers (<code>FallLine/fallline/web_audit.py</code>)"
    ]
  },
  {
    tag: "06 / ANALYSIS & AI AUDITING",
    title: "Packet Inspection & LLM Prompt-Injection Auditing",
    desc: "Inspecting packet captures, correlating multi-source exposure data, and testing AI/LLM endpoints against prompt injection and data leakage.",
    bullets: [
      "Wireshark PCAP analysis across HTTP, DNS CNAME chains, TLS/QUIC, and TCP Fast Retransmission (<code>RIFTCIRCUIT</code> Ex 2)",
      "BloodHound Active Directory JSON and OWASP ZAP / Burp Suite DAST report ingestion (<code>FallLine</code>)",
      "Outbound red-team prompt-injection evaluation with pre-redaction secret leak detection across 12 probe categories (<code>ArmorLLM</code>)"
    ]
  },
  {
    tag: "07 / SECURITY AUTOMATION",
    title: "Automated Remediation Playbooks & Regression Suites",
    desc: "Translating verified findings into repeatable remediation templates and automated regression tests.",
    bullets: [
      "Automated Ansible YAML playbook generation for UFW and <code>systemd</code> choke-point hardening (<code>FallLine/fallline/iac_generator.py</code>)",
      "Experimental Terraform HCL rule drafting for engineering review (<code>FallLine/fallline/iac_generator.py</code>)",
      "Automated <code>pytest</code> test suites verifying graph math, rule classification, and API endpoints (<code>87</code> tests in <code>FallLine</code>, <code>10</code> in <code>Sentinel-X</code>, <code>3</code> in <code>NetGuard</code>)"
    ]
  }
];

function selectCapability(index) {
  const data = CAPABILITIES_DATA[index];
  if (!data) return;

  const tiles = document.querySelectorAll(".cap-tile");
  tiles.forEach((tile, idx) => {
    const isTarget = idx === index;
    tile.classList.toggle("active", isTarget);
    tile.setAttribute("aria-selected", isTarget ? "true" : "false");
  });

  const tagEl = document.getElementById("cap-readout-tag");
  const titleEl = document.getElementById("cap-readout-title");
  const descEl = document.getElementById("cap-readout-desc");
  const listEl = document.getElementById("cap-readout-list");

  if (tagEl) tagEl.textContent = data.tag;
  if (titleEl) titleEl.textContent = data.title;
  if (descEl) descEl.textContent = data.desc;
  if (listEl) {
    listEl.innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join("");
  }
}

const APPROACH_STEPS = [
  {
    tag: "STAGE 01 / IDENTIFY",
    cue: "Analyzing attack surface...",
    title: "Identify Authorized Attack Surface",
    desc: "Enumerate listening TCP services, DNS SPF/DMARC records, web configuration exposures, and trust boundaries within an explicitly authorized scope (<code>scope.yaml</code> or isolated lab network)."
  },
  {
    tag: "STAGE 02 / INVESTIGATE",
    cue: "Mapping exposure paths...",
    title: "Investigate Multi-Step Exposure Chains",
    desc: "Analyze how individual findings connect: whether through a Dijkstra shortest-path graph (<code>paths.py</code>), a multipart HTTP <code>Range</code> header flood, or a packet capture in Wireshark."
  },
  {
    tag: "STAGE 03 / VALIDATE",
    cue: "Validating security controls...",
    title: "Validate with Paired Positive & Negative Tests",
    desc: "Reproduce the behavior safely using deterministic local benchmarks (<code>attack_lab_benchmark.py</code>, <code>MockBotClient</code>, or paired allow/deny checks) before designing a fix."
  },
  {
    tag: "STAGE 04 / REMEDIATE",
    cue: "Engineering choke-point controls...",
    title: "Remediate at the High-Impact Choke Point",
    desc: "Implement targeted controls where they break the attack chain: reverse-proxy header filters, Linux UFW / <code>systemd</code> hardening, Ansible playbooks, or extended router ACLs."
  },
  {
    tag: "STAGE 05 / VERIFY",
    cue: "Re-probing target socket...",
    title: "Verify Remediation on the Wire",
    desc: "Never rely on a closed ticket alone. Re-probe the TCP port directly (<code>verify.py</code>), inspect router ACL deny counters (<code>E16</code>), or run automated <code>pytest</code> assertions to confirm closure."
  },
  {
    tag: "STAGE 06 / DOCUMENT",
    cue: "Generating verification report...",
    title: "Document Evidence & Honest Limitations",
    desc: "Export structured reports (SARIF 2.1.0, HTML, PDF, CSV) and document exact technical boundaries so reviewers know what is verified, what is experimental, and what is simulated."
  }
];

let currentApproachIdx = 0;

function selectApproachStep(index) {
  const step = APPROACH_STEPS[index];
  if (!step) return;
  currentApproachIdx = index;

  const nodes = document.querySelectorAll(".wf-node");
  nodes.forEach((node, idx) => {
    node.classList.toggle("active", idx === index);
  });

  const tagEl = document.getElementById("wf-step-tag");
  const cueEl = document.getElementById("wf-snippet-cue");
  const titleEl = document.getElementById("wf-step-title");
  const descEl = document.getElementById("wf-step-desc");

  if (tagEl) tagEl.textContent = step.tag;
  if (cueEl) cueEl.textContent = step.cue;
  if (titleEl) titleEl.textContent = step.title;
  if (descEl) descEl.innerHTML = step.desc;
}

function initApproachCycle() {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  const panel = document.getElementById("approach");
  let paused = false;
  if (panel) {
    panel.addEventListener("mouseenter", () => { paused = true; });
    panel.addEventListener("mouseleave", () => { paused = false; });
    panel.addEventListener("focusin", () => { paused = true; });
    panel.addEventListener("focusout", () => { paused = false; });
  }

  setInterval(() => {
    if (!paused) {
      const next = (currentApproachIdx + 1) % APPROACH_STEPS.length;
      selectApproachStep(next);
    }
  }, 4400);
}

function openAboutDrawer(triggerEl = null) {
  activeModalTrigger = triggerEl || document.activeElement;

  const overlay = document.getElementById("modal-overlay");
  const eyebrow = document.getElementById("modal-eyebrow");
  const title = document.getElementById("modal-title");
  const body = document.getElementById("modal-body");
  const closeBtn = document.getElementById("modal-close-btn");

  if (!overlay || !title || !body) return;

  if (eyebrow) eyebrow.textContent = "PRACTITIONER PROFILE · ADEXPLOIT";
  title.textContent = "Abdulrazaq Adeyemi (AdeXploit)";

  body.innerHTML = `
    <section class="cs-section">
      <h3>Practitioner Overview</h3>
      <p>
        I am a cybersecurity practitioner and independent security builder operating under the <strong>AdeXploit</strong> identity. My work focuses on defensive security engineering, vulnerability management, attack-path analysis, protocol-level defense experiments, and network infrastructure verification.
      </p>
    </section>

    <section class="cs-section">
      <h3>Engineering Philosophy</h3>
      <p>
        Security is built by making assumptions explicit, testing them against reproducible conditions, and proving what a system actually does on the wire. Every repository and laboratory exercise in this portfolio separates verified functionality from experimental prototypes and paused lab work.
      </p>
    </section>

    <section class="cs-section">
      <h3>Verified Technical Stack</h3>
      <ul class="cs-list">
        <li><strong>Languages &amp; Frameworks:</strong> Python 3.11+, FastAPI, Pydantic, SQLAlchemy, SQLite, HTML5/CSS3/JavaScript, React/TypeScript</li>
        <li><strong>Security &amp; Network Tooling:</strong> Nmap, Naabu, HTTPX, Nuclei, Wireshark, Cisco Packet Tracer (IOS CLI simulation), Linux UFW &amp; systemd, Ansible</li>
        <li><strong>Standards &amp; Schemas:</strong> MITRE ATT&amp;CK, CISA KEV, FIRST EPSS, SARIF 2.1.0, RFC 7208 (SPF), RFC 7489 (DMARC), RFC 7233 (HTTP Range)</li>
      </ul>
    </section>
  `;

  overlay.classList.add("active");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (closeBtn) closeBtn.focus();
}

window.selectCapability = selectCapability;
window.selectApproachStep = selectApproachStep;
window.openAboutDrawer = openAboutDrawer;

/* ==========================================================================
   5. 11-Section Case Study & Evidence Lightbox Modal
   ========================================================================== */

function openCaseStudy(projectId, triggerEl = null) {
  const proj = PROJECTS.find((p) => p.id === projectId);
  if (!proj) return;

  activeModalTrigger = triggerEl || document.activeElement;

  const overlay = document.getElementById("modal-overlay");
  const eyebrow = document.getElementById("modal-eyebrow");
  const title = document.getElementById("modal-title");
  const body = document.getElementById("modal-body");
  const closeBtn = document.getElementById("modal-close-btn");

  if (!overlay || !title || !body) return;

  if (eyebrow) {
    eyebrow.textContent = `VERIFIED STATUS: ${proj.status} · ${proj.domain.toUpperCase()}`;
  }
  title.textContent = `${proj.name}: Technical Case Study`;

  const cs = proj.caseStudy;
  const objectivesList = cs.objectives.map((item) => `<li>${item}</li>`).join("");
  const implementationList = cs.implementation.map((item) => `<li>${item}</li>`).join("");
  const limitationsList = cs.limitations.map((item) => `<li>${item}</li>`).join("");
  const techBadges = cs.technologies.map((t) => `<span class="tech-tag">${t}</span>`).join("");

  let evidenceHtml = "";
  if (cs.evidenceGallery && cs.evidenceGallery.length > 0) {
    const cards = cs.evidenceGallery
      .map(
        (ev) => `
          <div class="cs-evidence-item">
            <img src="${ev.src}" alt="${ev.caption}" loading="lazy">
            <div class="cs-evidence-caption">${ev.caption}</div>
          </div>
        `
      )
      .join("");
    evidenceHtml = `
      <p>Actual captured evidence from the project repository / laboratory environment:</p>
      <div class="cs-evidence-grid">${cards}</div>
    `;
  } else if (proj.diagramKey && DIAGRAM_SVGS[proj.diagramKey]) {
    evidenceHtml = `
      <p>Labelled technical architecture illustration based on verified source modules (no fabricated screenshots):</p>
      <div class="project-diagram-wrap" style="margin-top:0.65rem;border:1px solid var(--border-color);border-radius:6px;">
        ${DIAGRAM_SVGS[proj.diagramKey]}
      </div>
    `;
  }

  const repoHtml = proj.repoUrl
    ? `<p>${cs.repository}</p><div style="margin-top:0.65rem;"><a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-neon">Open GitHub Repository &nearr;</a></div>`
    : `<p>${cs.repository}</p>`;

  body.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
      <span class="status-badge status-${proj.status}">${proj.statusBadgeText}</span>
      <span class="tech-tag">${proj.evidenceTypeLabel}</span>
    </div>

    <section class="cs-section">
      <h3>1. Overview</h3>
      <p>${cs.overview}</p>
    </section>

    <section class="cs-section">
      <h3>2. Problem</h3>
      <p>${cs.problem}</p>
    </section>

    <section class="cs-section">
      <h3>3. Objectives</h3>
      <ul class="cs-list">${objectivesList}</ul>
    </section>

    <section class="cs-section">
      <h3>4. Architecture</h3>
      <p>${cs.architecture}</p>
    </section>

    <section class="cs-section">
      <h3>5. Implementation (Personally Engineered)</h3>
      <ul class="cs-list">${implementationList}</ul>
    </section>

    <section class="cs-section">
      <h3>6. Technologies</h3>
      <div class="project-tags" style="margin-top:0.35rem;">${techBadges}</div>
    </section>

    <section class="cs-section">
      <h3>7. Evidence</h3>
      ${evidenceHtml}
    </section>

    <section class="cs-section">
      <h3>8. Testing and Validation</h3>
      <p>${cs.testing}</p>
    </section>

    <section class="cs-section">
      <h3>9. Limitations</h3>
      <ul class="cs-list">${limitationsList}</ul>
    </section>

    <section class="cs-section">
      <h3>10. Lessons Learned</h3>
      <p>${cs.lessons}</p>
    </section>

    <section class="cs-section">
      <h3>11. Repository</h3>
      ${repoHtml}
    </section>
  `;

  overlay.classList.add("active");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (closeBtn) closeBtn.focus();
}

function openImagePreview(src, caption) {
  activeModalTrigger = document.activeElement;

  const overlay = document.getElementById("modal-overlay");
  const eyebrow = document.getElementById("modal-eyebrow");
  const title = document.getElementById("modal-title");
  const body = document.getElementById("modal-body");
  const closeBtn = document.getElementById("modal-close-btn");

  if (!overlay || !title || !body) return;

  if (eyebrow) eyebrow.textContent = "VERIFIED PROJECT EVIDENCE PREVIEW";
  title.textContent = caption;
  body.innerHTML = `<img src="${src}" alt="${caption}" class="evidence-lightbox-img">`;

  overlay.classList.add("active");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (closeBtn) closeBtn.focus();
}

function closeModal(event) {
  if (event && event.target && event.target.id !== "modal-overlay") return;
  const overlay = document.getElementById("modal-overlay");
  if (!overlay) return;

  overlay.classList.remove("active");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (activeModalTrigger && typeof activeModalTrigger.focus === "function") {
    activeModalTrigger.focus();
    activeModalTrigger = null;
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const overlay = document.getElementById("modal-overlay");
    if (overlay && overlay.classList.contains("active")) {
      closeModal();
    }
  }
});

window.openCaseStudy = openCaseStudy;
window.openImagePreview = openImagePreview;
window.closeModal = closeModal;

/* ==========================================================================
   6. Entrance Reveal Animations & Active Nav Scroll Spy
   ========================================================================== */

let revealObserver = null;

function observeRevealItems() {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const items = document.querySelectorAll(".reveal-item");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("js-motion-ready");

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );
  }

  items.forEach((el, idx) => {
    if (!el.classList.contains("is-visible")) {
      el.style.transitionDelay = `${(idx % 4) * 45}ms`;
      revealObserver.observe(el);
    }
  });
}

function initNavScrollSpy() {
  const navLinks = document.querySelectorAll(".nav-link[data-section]");
  if (!navLinks.length || !("IntersectionObserver" in window)) return;

  const sectionIds = ["home", "projects", "capabilities", "approach", "about", "contact"];
  const targets = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === id);
          });
        }
      });
    },
    { threshold: 0.25, rootMargin: "-80px 0px -35% 0px" }
  );

  targets.forEach((t) => spy.observe(t));
}

/* ==========================================================================
   7. Contact Email Reveal, Copy & Mobile Navigation Toggle
   ========================================================================== */

function getObfuscatedEmail() {
  const part1 = "aGFyZGV4bWFybGV5";
  const part2 = "MzQwQGdtYWlsLmNvbQ==";
  try {
    return atob(part1 + part2);
  } catch (e) {
    return "";
  }
}

function revealContactEmail() {
  const email = getObfuscatedEmail();
  const link = document.getElementById("contact-email-link");
  if (link && email) {
    link.href = `mailto:${email}`;
    link.textContent = email;
  }
}

function copyContactEmail() {
  const email = getObfuscatedEmail();
  const feedback = document.getElementById("copy-feedback");
  if (!email) return;

  if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(email)
      .then(() => {
        if (feedback) {
          feedback.textContent = "Copied to clipboard";
          setTimeout(() => {
            feedback.textContent = "";
          }, 2500);
        }
      })
      .catch(() => {
        prompt("Copy email address:", email);
      });
  } else {
    prompt("Copy email address:", email);
  }
}

window.copyContactEmail = copyContactEmail;

function initNavToggle() {
  const toggle = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    const isActive = links.classList.toggle("active");
    toggle.setAttribute("aria-expanded", isActive ? "true" : "false");
  });

  links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      links.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!toggle.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* ==========================================================================
   Initialize AdeXploit Portfolio
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initHeroRoleTypewriter();
  initWorkstationTerminal();
  initTechnicalSnippetTicker();
  renderProjects("all");
  initFilters();
  initApproachCycle();
  initNavToggle();
  initNavScrollSpy();
  revealContactEmail();
  observeRevealItems();
});
