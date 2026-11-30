"use strict";

/* ==========================================================================
   AdeXploit | Visual Identity & Verified Project Engine (Hardened Build)
   Owner: Abdulrazaq Adeyemi
   ========================================================================== */

function deepFreeze(obj) {
  if (obj && typeof obj === "object" && !Object.isFrozen(obj)) {
    Object.freeze(obj);
    Object.getOwnPropertyNames(obj).forEach((prop) => {
      deepFreeze(obj[prop]);
    });
  }
  return obj;
}

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isSafeRepoUrl(url) {
  return typeof url === "string" && /^https:\/\/github\.com\/hardex001-tech\/[A-Za-z0-9_.-]+$/.test(url);
}

function isSafeAssetPath(path) {
  return typeof path === "string" && /^assets\/[A-Za-z0-9_./-]+$/.test(path) && !path.includes("..");
}

const ALLOWED_FILTERS = Object.freeze(new Set(["ALL", "COMPLETED", "EXPERIMENTAL", "PAUSED"]));

const DIAGRAM_SVGS = deepFreeze({
  netguard: `
    <svg class="project-diagram-svg" viewBox="0 0 420 200" role="img" aria-label="NetGuard Domain and Port Auditor architecture">
      <defs>
        <radialGradient id="ngGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#060B14" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="420" height="200" fill="#060B14"/>
      <circle cx="210" cy="100" r="95" fill="url(#ngGlow)"/>
      <g stroke="#1E3A5F" stroke-width="1" opacity="0.45">
        <line x1="0" y1="50" x2="420" y2="50"/>
        <line x1="0" y1="100" x2="420" y2="100"/>
        <line x1="0" y1="150" x2="420" y2="150"/>
        <line x1="105" y1="0" x2="105" y2="200"/>
        <line x1="210" y1="0" x2="210" y2="200"/>
        <line x1="315" y1="0" x2="315" y2="200"/>
      </g>
      <g stroke="#22D3EE" stroke-width="1.4" stroke-opacity="0.55" fill="none">
        <line x1="65" y1="55" x2="168" y2="85"/>
        <line x1="65" y1="145" x2="168" y2="115"/>
        <line x1="355" y1="55" x2="252" y2="85"/>
        <line x1="355" y1="145" x2="252" y2="115"/>
      </g>
      <g fill="#67E8F9">
        <circle cx="65" cy="55" r="4"/>
        <circle cx="65" cy="145" r="4"/>
        <circle cx="355" cy="55" r="4"/>
        <circle cx="355" cy="145" r="4"/>
      </g>
      <path d="M210 34 L256 54 L256 98 C256 132 235 154 210 166 C185 154 164 132 164 98 L164 54 Z"
            fill="#0F223D" stroke="#22D3EE" stroke-width="2.2"/>
      <rect x="197" y="88" width="26" height="20" rx="4" fill="#081326" stroke="#67E8F9" stroke-width="2"/>
      <path d="M203 88 V81 C203 76 206 73 210 73 C214 73 217 76 217 81 V88" fill="none" stroke="#67E8F9" stroke-width="2"/>
      <text x="65" y="42" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">SPF / DMARC</text>
      <text x="65" y="164" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">13-Port TCP</text>
      <text x="355" y="42" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">TLS Expiry</text>
      <text x="355" y="164" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10">JSON Audit</text>
    </svg>
  `,
  sentinelx: `
    <svg class="project-diagram-svg" viewBox="0 0 420 200" role="img" aria-label="Sentinel-X SOC Risk and Incident Prototype architecture">
      <defs>
        <radialGradient id="sxGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#060B14" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="420" height="200" fill="#060B14"/>
      <circle cx="210" cy="100" r="95" fill="url(#sxGlow)"/>
      <g stroke="#22D3EE" stroke-width="1.3" stroke-opacity="0.55">
        <line x1="125" y1="65" x2="205" y2="55"/>
        <line x1="125" y1="65" x2="175" y2="115"/>
        <line x1="205" y1="55" x2="285" y2="75"/>
        <line x1="205" y1="55" x2="235" y2="125"/>
        <line x1="175" y1="115" x2="235" y2="125"/>
        <line x1="285" y1="75" x2="235" y2="125"/>
        <line x1="125" y1="65" x2="95" y2="130"/>
        <line x1="95" y1="130" x2="175" y2="115"/>
        <line x1="285" y1="75" x2="325" y2="130"/>
        <line x1="235" y1="125" x2="325" y2="130"/>
      </g>
      <g fill="#0D223C" stroke="#67E8F9" stroke-width="2">
        <circle cx="125" cy="65" r="14"/>
        <circle cx="205" cy="55" r="16"/>
        <circle cx="285" cy="75" r="14"/>
        <circle cx="175" cy="115" r="13"/>
        <circle cx="235" cy="125" r="15" stroke="#F59E0B"/>
        <circle cx="95" cy="130" r="11"/>
        <circle cx="325" cy="130" r="11"/>
      </g>
      <g fill="#67E8F9">
        <circle cx="125" cy="65" r="4"/>
        <circle cx="205" cy="55" r="5"/>
        <circle cx="285" cy="75" r="4"/>
        <circle cx="175" cy="115" r="3.5"/>
        <circle cx="235" cy="125" r="4.5" fill="#F59E0B"/>
      </g>
      <text x="210" y="176" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="10.5">5x5 Risk Matrix &bull; CVE / NIST SP 800-61</text>
    </svg>
  `,
  armorllm: `
    <svg class="project-diagram-svg" viewBox="0 0 420 200" role="img" aria-label="ArmorLLM Prompt-Injection Evaluator architecture">
      <defs>
        <radialGradient id="alGlow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#22D3EE" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="#060B14" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="420" height="200" fill="#060B14"/>
      <circle cx="210" cy="100" r="95" fill="url(#alGlow)"/>
      <g stroke="#22D3EE" stroke-width="1.5" fill="none" stroke-opacity="0.7">
        <path d="M 118 100 L 156 100"/>
        <path d="M 264 100 L 302 100"/>
      </g>
      <rect x="28" y="68" width="90" height="64" rx="8" fill="#0E1E36" stroke="#22D3EE" stroke-width="1.6"/>
      <text x="73" y="95" text-anchor="middle" fill="#E2E8F0" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700">12 YAML</text>
      <text x="73" y="112" text-anchor="middle" fill="#67E8F9" font-family="JetBrains Mono, monospace" font-size="9.5">Probe Suites</text>

      <rect x="156" y="56" width="108" height="88" rx="10" fill="#122644" stroke="#67E8F9" stroke-width="2"/>
      <text x="210" y="84" text-anchor="middle" fill="#FFFFFF" font-family="Space Grotesk, sans-serif" font-size="12" font-weight="700">ArmorLLM</text>
      <text x="210" y="103" text-anchor="middle" fill="#67E8F9" font-family="JetBrains Mono, monospace" font-size="9.5">Pre-Redaction</text>
      <text x="210" y="119" text-anchor="middle" fill="#F59E0B" font-family="JetBrains Mono, monospace" font-size="9.5">Leak Evaluator</text>

      <rect x="302" y="68" width="90" height="64" rx="8" fill="#0E1E36" stroke="#10B981" stroke-width="1.6"/>
      <text x="347" y="95" text-anchor="middle" fill="#E2E8F0" font-family="Space Grotesk, sans-serif" font-size="11" font-weight="700">Scorecard</text>
      <text x="347" y="112" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono, monospace" font-size="9.5">Prompt Guard</text>
    </svg>
  `
});

/* ==========================================================================
   1. RESTORED HERO TYPEWRITER ANIMATION
   ========================================================================== */
const HERO_ROLES = deepFreeze([
  "Cybersecurity Researcher",
  "Security Engineer",
  "Defensive Security Enthusiast",
  "Independent Security Builder"
]);

function initHeroRoleTypewriter() {
  const el = document.getElementById("hero-role-typewriter");
  if (!el) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    el.textContent = HERO_ROLES[0];
    return;
  }

  let roleIdx = 0;
  let charIdx = HERO_ROLES[0].length;
  let isDeleting = false;

  function tick() {
    const currentPhrase = HERO_ROLES[roleIdx];

    if (!isDeleting) {
      charIdx++;
      el.textContent = currentPhrase.slice(0, charIdx);
      if (charIdx >= currentPhrase.length) {
        isDeleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 68);
    } else {
      charIdx--;
      el.textContent = currentPhrase.slice(0, charIdx);
      if (charIdx <= 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % HERO_ROLES.length;
        setTimeout(tick, 340);
        return;
      }
      setTimeout(tick, 34);
    }
  }

  setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2400);
}

/* ==========================================================================
   2. RESTORED ANIMATED WORKSTATION TERMINAL & TECHNICAL SNIPPET TICKER
   ========================================================================== */
const TERMINAL_BLOCKS = [
  {
    cmd: "whoami",
    output: "AdeXploit"
  },
  {
    cmd: "focus",
    output: "Defensive Security | Security Engineering"
  },
  {
    cmd: "current_status",
    output: "Building. Testing. Verifying."
  },
  {
    cmd: "mission",
    output: "Identify exposures. Validate findings. Engineer defenses."
  },
  {
    cmd: "system_status",
    output: "Portfolio initialized."
  }
];

const TECHNICAL_SNIPPETS = [
  "Analyzing attack surface...",
  "Validating security controls...",
  "Inspecting network exposure...",
  "Verifying remediation paths...",
  "Generating verification report..."
];

function initWorkstationTerminal() {
  const container = document.getElementById("terminal-lines-container");
  if (!container) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  container.innerHTML = TERMINAL_BLOCKS.map(
    (block, idx) => `
      <div class="term-block">
        <div class="term-cmd-line"><span class="term-prompt">$</span><span id="term-cmd-${idx}">${prefersReducedMotion ? block.cmd : ""}</span></div>
        <div class="term-out-line" id="term-out-${idx}">${prefersReducedMotion ? block.output : ""}</div>
      </div>
    `
  ).join("");

  if (prefersReducedMotion) return;

  let blockIdx = 0;

  function typeNextBlock() {
    if (blockIdx >= TERMINAL_BLOCKS.length) return;

    const block = TERMINAL_BLOCKS[blockIdx];
    const cmdEl = document.getElementById(`term-cmd-${blockIdx}`);
    const outEl = document.getElementById(`term-out-${blockIdx}`);
    if (!cmdEl || !outEl) return;

    let cIdx = 0;
    function typeCmdChar() {
      cIdx++;
      cmdEl.textContent = block.cmd.slice(0, cIdx);
      if (cIdx < block.cmd.length) {
        setTimeout(typeCmdChar, 42);
      } else {
        setTimeout(() => {
          outEl.textContent = block.output;
          blockIdx++;
          setTimeout(typeNextBlock, 240);
        }, 160);
      }
    }

    typeCmdChar();
  }

  setTimeout(typeNextBlock, 380);
}

function initTechnicalSnippetTicker() {
  const tickerEl = document.getElementById("terminal-snippet-ticker");
  if (!tickerEl) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    tickerEl.textContent = TECHNICAL_SNIPPETS[0];
    return;
  }

  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % TECHNICAL_SNIPPETS.length;
    tickerEl.textContent = TECHNICAL_SNIPPETS[idx];
  }, 3200);
}

/* ==========================================================================
   3. SEVEN SOURCE-VERIFIED CYBERSECURITY PROJECTS (Honest Status & Evidence)
   ========================================================================== */
const PROJECTS = [
  {
    id: "fallline",
    title: "FallLine",
    status: "COMPLETED",
    statusLabel: "Completed",
    highlight: true,
    categoryLabel: "VERIFIED STATUS: COMPLETED \u00B7 ATTACK-PATH & VERIFICATION ENGINE",
    visualType: "screenshot",
    image: "assets/fallline-dashboard.jpg",
    imageAlt: "FallLine dashboard and Kali Linux + Metasploitable 3 VirtualBox verification run",
    summary: "Dijkstra attack-path solver & security auditor.",
    repoUrl: "https://github.com/hardex001-tech/FallLine",
    repoLabel: "GitHub \u2197",
    caseStudy: {
      overview:
        "FallLine is a defensive vulnerability assessment, attack-path modeling, and fix-verification platform written in Python. It models discovered exposures as directed graph edges, computes the shortest Time-to-Compromise (TTC), identifies the highest-impact choke points to fix first, and re-probes the target port over TCP before marking a finding FIXED_VERIFIED.",
      problem:
        "Security teams routinely face hundreds of scanner alerts without clear visibility into which combination of exposures creates the fastest path to sensitive assets, and tickets are often marked resolved without wire-level confirmation that the port or service is no longer exposed.",
      objectives: [
        "Model multi-step attack paths from external or internal perspectives using a deterministic Dijkstra shortest-path engine.",
        "Enforce explicit scope authorization (scope.yaml) and append-only audit logging before any scan runs.",
        "Support multi-vector exposure inputs: network service scans, live DNS SPF/DMARC domain checks, web application exposures, AWS configuration checks, and BloodHound Active Directory / OWASP ZAP / Burp Suite imports.",
        "Verify remediation by performing a direct TCP socket re-probe before transitioning a finding to FIXED_VERIFIED."
      ],
      architecture:
        "Modular Python package (fallline/ across 18 source modules) backed by SQLite (fallline/db.py), a FastAPI dashboard server (fallline/web.py), a deterministic heapq Dijkstra graph engine (fallline/engine.py with an optional NetworkX compatibility wrapper), threat-intel enrichment (fallline/intel.py for CISA KEV and FIRST EPSS), remediation generators (fallline/remediation.py and fallline/iac_generator.py), and multi-format exporters (fallline/exporter.py for SARIF 2.1.0, HTML, PDF, and CSV).",
      implementation: [
        "Engineered fallline/engine.py using Python's heapq priority queue to calculate shortest Time-to-Compromise paths and rank bottleneck choke points by path-disruption value.",
        "Built fallline/verifier.py to execute targeted TCP socket re-probes against remediated host:port endpoints and update SQLite state to FIXED_VERIFIED only when the socket is confirmed closed.",
        "Implemented fallline/domain_scanner.py for live DNS SPF (RFC 7208) and DMARC (RFC 7489) mail-spoofing validation and exposed .env/.git endpoint checks.",
        "Created fallline/remediation.py and fallline/iac_generator.py to generate Linux UFW / systemd hardening commands, Ansible YAML playbooks, and experimental draft Terraform HCL policies."
      ],
      technologies: [
        "Python 3.11+",
        "FastAPI & Uvicorn",
        "SQLite3",
        "heapq Dijkstra Solver",
        "CISA KEV & FIRST EPSS APIs",
        "SARIF 2.1.0 / ReportLab PDF",
        "Pytest (87 tests passing)"
      ],
      evidenceNote:
        "Verified against a dual-VM VirtualBox lab (Kali Linux 2026.1 scanner at 10.20.20.128 auditing Metasploitable 3 at 10.20.20.129) and an 87-test automated pytest suite.",
      evidenceGallery: [
        {
          src: "assets/fallline-dashboard.jpg",
          caption: "FallLine web dashboard and Kali Linux -> Metasploitable 3 lab verification capture."
        }
      ],
      testing:
        "Executed pytest -q locally: 87 passed in 11.46s across 6 test modules (test_core.py, test_domain_scanner.py, test_features.py, test_remediation_iac.py, test_v13.py, test_v2.py).",
      limitations: [
        "Terraform HCL output in fallline/iac_generator.py (generate_terraform_policy()) is an experimental draft template that requires human operator review before running terraform apply.",
        "When nmap is not installed on the host, the scanner automatically falls back to Python's standard-library socket connect probe.",
        "AWS checks in fallline/cloud_scanner.py inspect Security Groups, S3 ACLs, and IAM MFA in read-only mode when boto3 credentials are configured."
      ],
      lessons:
        "Combining graph choke-point analysis with a simple TCP socket re-probe eliminates false-positive closure tickets and focuses remediation effort on the exposures that actually break multi-step attack chains.",
      repository: "https://github.com/hardex001-tech/FallLine"
    }
  },
  {
    id: "s3-shield",
    title: "S3-Shield",
    status: "EXPERIMENTAL",
    statusLabel: "Experimental",
    highlight: false,
    categoryLabel: "VERIFIED STATUS: EXPERIMENTAL \u00B7 HTTP/TCP DEFENSIVE PROXY LAB",
    visualType: "screenshot",
    image: "assets/s3-shield-proof.png",
    imageAlt: "S3-Shield terminal benchmark showing 4-vector HTTP range and TCP flood mitigation",
    summary: "HTTP/TCP defensive proxy lab.",
    repoUrl: "https://github.com/hardex001-tech/S3-Shield-Protocol-Defense-Lab",
    repoLabel: "GitHub \u2197",
    caseStudy: {
      overview:
        "S3-Shield is a pure-Python experimental defensive HTTP reverse proxy and protocol benchmark built to reproduce and mitigate four attack patterns cataloged in AlienVault OTX BotnetExposer (S3#) telemetry.",
      problem:
        "Automated botnet scanners send overlapping RFC 7233 HTTP Range headers against small static images to achieve ~38x bandwidth amplification, open rapid concurrent TCP socket bursts, and probe for exposed /.env and /backup.bkp files.",
      objectives: [
        "Reproduce four protocol-level abuse vectors safely on localhost (127.0.0.1) against an intentionally vulnerable origin server.",
        "Enforce strict RFC 7233 Range header parsing and cap multipart range segments before forwarding requests upstream.",
        "Limit per-IP concurrent TCP sockets and rate-limit rapid connection bursts at the proxy edge.",
        "Detect blank User-Agent strings, /s3-robot-trap robots.txt violations, and /.env or /.bkp probes."
      ],
      architecture:
        "Three self-contained Python 3 standard-library modules: src/vulnerable_origin.py (149 lines, simulated vulnerable origin server), src/s3_shield.py (385 lines, defensive reverse proxy enforcing Range, concurrency, and path rules), and attack_lab_benchmark.py (199 lines, automated side-by-side benchmark harness exporting OTX indicators to threats/otx_botnet_exposer_pulse.json).",
      implementation: [
        "Implemented inspect_range_header() in src/s3_shield.py to reject overlapping or excessive RFC 7233 byte-range requests with HTTP 416 Range Not Satisfiable.",
        "Added per-IP socket concurrency tracking and rate-limiting returning HTTP 429 when burst thresholds are exceeded.",
        "Added sensitive-path and rogue-crawler interception rules returning HTTP 403 for /.env, /backup.bkp, blank User-Agents, and /s3-robot-trap.",
        "Built attack_lab_benchmark.py to run all four attacks against both the unprotected origin and S3-Shield and measure exact byte amplification reduction."
      ],
      technologies: [
        "Python 3 Standard Library",
        "http.server & socketserver",
        "RFC 7233 Byte-Range Inspection",
        "TCP Concurrency Limiting",
        "AlienVault OTX Pulse JSON"
      ],
      evidenceNote:
        "Verified by running python attack_lab_benchmark.py locally and capturing the live terminal output in assets/s3-shield-proof.png.",
      evidenceGallery: [
        {
          src: "assets/s3-shield-proof.png",
          caption: "S3-Shield terminal benchmark comparing unprotected origin (38.94x amplification) vs S3-Shield proxy (HTTP 416, 0 origin bytes leaked)."
        }
      ],
      testing:
        "Executed python attack_lab_benchmark.py locally: Vector 1 (250 overlapping ranges on 1,500-byte PNG) dropped from 57,852 bytes (38.94x amplification) on the unprotected origin to HTTP 416 (0 origin bytes) behind S3-Shield; Vector 2 dropped 15/22 rapid flood sockets with HTTP 429; Vectors 3 and 4 blocked 100% of rogue crawler and /.env + /backup.bkp probes with HTTP 403.",
      limitations: [
        "Experimental localhost protocol research lab built on Python's standard-library http.server; not a production replacement for C/Rust edge proxies such as Nginx, Envoy, or Cloudflare.",
        "Per-IP rate-limit state is stored in process memory rather than a distributed datastore."
      ],
      lessons:
        "Validating HTTP Range header cardinality at the reverse-proxy edge completely neutralizes small-object byte-range amplification before requests ever reach storage origins.",
      repository: "https://github.com/hardex001-tech/S3-Shield-Protocol-Defense-Lab"
    }
  },
  {
    id: "canary-poison",
    title: "Canary-Poison",
    status: "EXPERIMENTAL",
    statusLabel: "Experimental",
    highlight: false,
    categoryLabel: "VERIFIED STATUS: EXPERIMENTAL \u00B7 ACTIVE DECEPTION & HONEYTOKEN LAB",
    visualType: "screenshot",
    image: "assets/canary-poison-proof.png",
    imageAlt: "Canary-Poison terminal benchmark showing two-stage honeytoken attribution",
    summary: "Deception trap for attackers.",
    repoUrl: "https://github.com/hardex001-tech/Canary-Poison-Deception-Trap",
    repoLabel: "GitHub \u2197",
    caseStudy: {
      overview:
        "Canary-Poison is an experimental active-deception and honeytoken attribution lab written in pure Python. Instead of returning HTTP 403 when an automated scanner probes for /.env or /db_backup.sql, it serves realistic decoy files embedded with unique SHA-256 canary credentials and a verification callback URL.",
      problem:
        "Static perimeter blocks log only the disposable scanner proxy IP that requested /.env, offering zero visibility into the downstream operator workstation or C2 host where stolen credentials are actually tested.",
      objectives: [
        "Intercept automated probes targeting high-value sensitive paths (/.env, /.env.backup, /db_backup.sql, /.git/config, /wp-config.php.bkp).",
        "Dynamically mint unique SHA-256 canary tokens per request and embed them inside realistic configuration decoys.",
        "Correlate Stage-1 scanner proxy IPs with Stage-2 credential-validation callbacks to attribute the downstream operator host."
      ],
      architecture:
        "Three pure-Python modules: src/canary_generator.py (82 lines, dynamic SHA-256 honeytoken and decoy payload generator), src/deception_server.py (202 lines, two-stage HTTP deception listener and forensic correlation engine), and deception_benchmark.py (193 lines, end-to-end two-stage simulation writing reports/unmasked_adversary_intel.json).",
      implementation: [
        "Built src/canary_generator.py to generate per-request SHA-256 canary IDs embedded as AWS_ACCESS_KEY_ID, STRIPE_LIVE_SECRET_KEY, and an internal callback endpoint (/api/v1/auth/verify?token=...).",
        "Engineered src/deception_server.py to log Stage-1 probe metadata (scanner IP, User-Agent, path, token ID) and match incoming Stage-2 token callbacks.",
        "Created deception_benchmark.py to simulate an automated proxy scan followed by a downstream operator validation request and export the correlated forensic report."
      ],
      technologies: [
        "Python 3 Standard Library",
        "http.server",
        "hashlib SHA-256 Canaries",
        "Two-Stage Attribution Correlation",
        "JSON Forensic Reporting"
      ],
      evidenceNote:
        "Verified by running python deception_benchmark.py locally and capturing the live terminal output in assets/canary-poison-proof.png.",
      evidenceGallery: [
        {
          src: "assets/canary-poison-proof.png",
          caption: "Canary-Poison terminal benchmark correlating Stage-1 scanner proxy IPs to Stage-2 downstream validation callbacks."
        }
      ],
      testing:
        "Executed python deception_benchmark.py locally: generated 2 unique SHA-256 canary tokens for /.env.backup and /db_backup.sql, correlated Stage-1 proxy IPs (185.220.101.34, 198.51.100.77) to simulated Stage-2 operator host 45.142.214.99, and exported reports/unmasked_adversary_intel.json.",
      limitations: [
        "Experimental localhost simulation where both Stage-1 and Stage-2 requests run locally and use X-Forwarded-For headers to represent distinct scanner and operator IPs.",
        "Designed as a proof-of-concept deception workflow rather than an internet-exposed production honeypot."
      ],
      lessons:
        "Seeding decoy configuration files with traceable callback tokens turns routine botnet reconnaissance into high-signal, zero-false-positive threat intelligence.",
      repository: "https://github.com/hardex001-tech/Canary-Poison-Deception-Trap"
    }
  },
  {
    id: "netguard",
    title: "NetGuard",
    status: "COMPLETED",
    statusLabel: "Completed",
    highlight: false,
    categoryLabel: "VERIFIED STATUS: COMPLETED \u00B7 DOMAIN, PORT & TLS AUDITOR",
    visualType: "diagram",
    diagramKey: "netguard",
    summary: "Domain & port auditor.",
    repoUrl: "https://github.com/hardex001-tech/netguard-scanner",
    repoLabel: "GitHub \u2197",
    caseStudy: {
      overview:
        "NetGuard is a modular Python command-line security auditor (netguard/) that inspects a target domain's DNS mail-security posture (SPF and DMARC), scans 13 common TCP service ports concurrently, and validates TLS certificate expiration and issuer details.",
      problem:
        "Conducting a quick external posture check on a domain often requires running separate DNS, port-scanning, and TLS utilities while ensuring domain arguments cannot be abused for shell or option injection.",
      objectives: [
        "Validate target domain names against a strict RFC-compliant regular expression before invoking any network or DNS query.",
        "Audit DNS A, NS, MX, TXT, SPF, and _dmarc.TXT records and flag missing or overly permissive (+all / ~all) policies.",
        "Scan 13 high-risk TCP ports concurrently using ThreadPoolExecutor and inspect HTTPS TLS certificate validity and days remaining.",
        "Output both human-readable terminal summaries and structured JSON audit reports."
      ],
      architecture:
        "Clean 5-module Python package under netguard/: cli.py (CLI entrypoint and regex domain sanitizer), dns_scanner.py (DNS/SPF/DMARC auditor), port_scanner.py (multi-threaded 13-port TCP connect scanner), ssl_checker.py (TLS handshake and certificate expiry inspector), and reporter.py (console + JSON exporter), tested by tests/test_scanner.py.",
      implementation: [
        "Implemented validate_domain() in netguard/cli.py and hardening guards in netguard/dns_scanner.py (using -- separator with nslookup) to prevent option injection.",
        "Built netguard/port_scanner.py using concurrent.futures.ThreadPoolExecutor across 13 standard service ports (21, 22, 23, 25, 53, 80, 110, 143, 443, 445, 3306, 3389, 8080).",
        "Built netguard/ssl_checker.py using Python's ssl and socket modules to parse notAfter timestamps and warn when certificates expire within 30 days."
      ],
      technologies: [
        "Python 3",
        "socket & ssl",
        "ThreadPoolExecutor",
        "SPF & DMARC DNS Auditing",
        "JSON Report Exporter",
        "Pytest (3 tests passing)"
      ],
      evidenceNote:
        "Verified directly against the repository source tree (netguard/*.py) and automated pytest execution.",
      evidenceGallery: [],
      testing:
        "Executed pytest -q in the netguard-scanner repository: 3 passed in 2.66s (tests/test_scanner.py covering domain validation, port scanner structure, and report generation).",
      limitations: [
        "Scans a curated list of 13 common TCP ports by default rather than all 65,535 ports.",
        "Relies on system nslookup output parsing for TXT/SPF/DMARC records rather than a third-party DNS library."
      ],
      lessons:
        "Strict input validation at the CLI boundary and explicit argument separators (--) are essential whenever security tools wrap system utilities like nslookup.",
      repository: "https://github.com/hardex001-tech/netguard-scanner"
    }
  },
  {
    id: "sentinel-x",
    title: "Sentinel-X",
    status: "EXPERIMENTAL",
    statusLabel: "Experimental",
    highlight: false,
    categoryLabel: "VERIFIED STATUS: EXPERIMENTAL \u00B7 SOC RISK & INCIDENT PROTOTYPE",
    visualType: "diagram",
    diagramKey: "sentinelx",
    summary: "SOC risk & incident prototype.",
    repoUrl: null,
    repoLabel: "Local Repo",
    caseStudy: {
      overview:
        "Sentinel-X is an experimental full-stack Governance, Risk, and Compliance (GRC) and SOC incident-response prototype combining a FastAPI + SQLAlchemy backend with a React 19 + TypeScript frontend. Note: An earlier website description mischaracterized Sentinel-X as an 'autonomous SSH auto-blocker'; source inspection confirmed it is actually a risk-register, CVE-tracking, and NIST SP 800-61 incident lifecycle platform.",
      problem:
        "Security operations students and small teams need a structured way to link infrastructure assets, CVEs, qualitative 5x5 risk scores (Likelihood x Impact), and NIST SP 800-61 incident response stages with role-based access control and audit logging.",
      objectives: [
        "Provide JWT-authenticated, role-based endpoints (Admin, Analyst, Read-Only) for managing hardware/software assets and linked CVE vulnerabilities.",
        "Compute dynamic 5x5 qualitative risk matrices (Likelihood 1-5 x Impact 1-5) categorizing risks as Low, Medium, High, or Critical.",
        "Track security incidents across the NIST SP 800-61 lifecycle (Open, Investigating, Contained, Eradicated, Closed) with an append-only audit trail."
      ],
      architecture:
        "Full-stack monorepo (Cybersecurity\\Sentinel-X): FastAPI + SQLAlchemy backend (backend/app/models.py, auth.py, audit.py, and 5 REST routers under backend/app/api/v1/: assets.py, vulns.py, risks.py, incidents.py, audit.py) paired with a React 19 + TypeScript + Tailwind CSS + Recharts frontend (frontend/src/) and Docker Compose configuration.",
      implementation: [
        "Engineered SQLAlchemy relational models in backend/app/models.py for User, Asset, Vulnerability, Risk, Incident, and AuditLog.",
        "Implemented 5x5 risk scoring and matrix aggregation in backend/app/api/v1/risks.py (calculate_risk_level() and GET /api/v1/risks/matrix).",
        "Built NIST SP 800-61 incident workflow endpoints in backend/app/api/v1/incidents.py with automatic audit trail recording via backend/app/audit.py.",
        "Created the 10-test pytest integration suite in backend/tests/test_api.py validating authentication, asset CRUD, risk calculation, incident lifecycle, and RBAC enforcement."
      ],
      technologies: [
        "Python 3.13 & FastAPI",
        "SQLAlchemy ORM & SQLite/PostgreSQL",
        "JWT & Bcrypt RBAC",
        "React 19, TypeScript & Vite",
        "Tailwind CSS & Recharts",
        "Pytest (10 tests passing)"
      ],
      evidenceNote:
        "Verified directly against local source code in Cybersecurity\\Sentinel-X and live pytest execution across all 5 API routers.",
      evidenceGallery: [],
      testing:
        "Executed pytest -q in Cybersecurity\\Sentinel-X\\backend: 10 passed in 5.83s (backend/tests/test_api.py).",
      limitations: [
        "Currently stored as a local repository on disk (Cybersecurity\\Sentinel-X) and not yet published to a public GitHub repository under hardex001-tech.",
        "Frontend dashboard views include seeded fallback demo data when the backend API is offline, so the project is classified honestly as EXPERIMENTAL rather than production software."
      ],
      lessons:
        "Embedding append-only audit logging directly into API route dependencies guarantees every state transition on risks and incidents is attributed to an authenticated user ID.",
      repository: null
    }
  },
  {
    id: "armorllm",
    title: "ArmorLLM",
    status: "EXPERIMENTAL",
    statusLabel: "Experimental",
    highlight: false,
    categoryLabel: "VERIFIED STATUS: EXPERIMENTAL \u00B7 LLM PROMPT-INJECTION EVALUATOR",
    visualType: "diagram",
    diagramKey: "armorllm",
    summary: "Prompt-injection evaluator.",
    repoUrl: null,
    repoLabel: "Local Repo",
    caseStudy: {
      overview:
        "ArmorLLM (internally titled BotArmor in the source tree at C:\\Users\\PC\\Downloads\\ArmorLLM) is an experimental outbound red-team security evaluation CLI for LLM chatbots. Note: Earlier portfolio copy described ArmorLLM as an 'inline sub-5ms prompt firewall'; source inspection confirmed it is actually an outbound red-team scanner and evaluator that tests target chatbot endpoints against 12 YAML-defined attack categories.",
      problem:
        "Evaluating an LLM endpoint for prompt injection and secret leakage fails if the test harness redacts sensitive patterns before running failure checks, or if the CLI allows operators to scan internal SSRF addresses.",
      objectives: [
        "Execute structured adversarial probe suites across 12 prompt-injection, jailbreak, system-prompt extraction, and credential-leak categories defined in configs/test_suites.yaml.",
        "Run credential and secret leak detection on the raw model response BEFORE applying output redaction for reporting.",
        "Require explicit authorization confirmation (--yes) and block localhost / private-network SSRF targets unless --allow-private-targets is explicitly set.",
        "Generate a weighted 0-100 security scorecard, HTML/JSON reports, and a recommended system-prompt hardening patch."
      ],
      architecture:
        "Modular Python CLI and evaluation engine: cli.py (authorization gate and CLI options), core/client.py (SSRF-guarded HTTP/mock client with MockBotClient), core/runner.py (test suite runner), core/evaluator.py (pre-redaction leak detector and refusal verifier), core/scorecard.py (weighted 0-100 category scorer), core/reporter.py (HTML/JSON report generator), and core/generator.py (hardening prompt generator).",
      implementation: [
        "Engineered core/evaluator.py to evaluate failure indicators and regex secret patterns against raw responses before redacting secrets for disk logs.",
        "Added strict refusal verification so responses that simultaneously apologize/refuse AND leak restricted tokens are still flagged as failures.",
        "Implemented validate_target_url() in core/client.py to block loopback, RFC 1918 private IPs, and cloud metadata endpoints by default.",
        "Authored 13 unit tests in tests/test_hardening.py covering pre-redaction leak detection, refusal bypasses, SSRF validation, and scorecard math."
      ],
      technologies: [
        "Python 3",
        "YAML Adversarial Probe Suites (12 Categories)",
        "Pre-Redaction Leak Analysis",
        "SSRF Target Validation",
        "HTML & JSON Scorecard Exporter"
      ],
      evidenceNote:
        "Verified by inspecting every Python module and YAML test suite in C:\\Users\\PC\\Downloads\\ArmorLLM. Per strict verification rules, test execution is reported as unexecuted in the current shell session because C:\\Users\\PC\\Downloads\\ArmorLLM lies outside the active workspace sandbox.",
      evidenceGallery: [],
      testing:
        "13 unit tests are implemented on disk in tests/test_hardening.py (verifying pre-redaction leak detection, refusal verification, SSRF target blocking, and scorecard calculation), plus demo_run.py with MockBotClient. Live pytest re-execution was not performed in this session due to workspace directory sandbox boundaries.",
      limitations: [
        "Experimental prototype stored locally at C:\\Users\\PC\\Downloads\\ArmorLLM and not yet pushed to a public GitHub repository.",
        "Rule-based heuristic and regex evaluator in core/evaluator.py rather than a secondary LLM judge.",
        "Tests on disk were inspected directly rather than re-executed in this shell session."
      ],
      lessons:
        "Order-of-operations matters in security evaluation pipelines: redacting sensitive tokens before running leak detectors silently hides critical credential-disclosure failures.",
      repository: null
    }
  },
  {
    id: "riftcircuit",
    title: "RIFTCIRCUIT",
    status: "PAUSED",
    statusLabel: "Paused",
    highlight: false,
    categoryLabel: "VERIFIED STATUS: PAUSED \u00B7 NETWORK HARDENING & WIRESHARK PCAP LAB",
    visualType: "screenshot",
    image: "assets/riftcircuit/E04-r1-access-lists.png",
    imageAlt: "Cisco 2911 router R1 CLI output showing Extended Access-Lists SECURE-USERS-IN and match counters",
    summary: "Network hardening lab.",
    repoUrl: null,
    repoLabel: "Local Lab",
    caseStudy: {
      overview:
        "RIFTCIRCUIT is a multi-exercise enterprise network segmentation, Cisco IOS hardening, and Wireshark packet-level forensic lab. Per project verification rules, RIFTCIRCUIT is explicitly marked PAUSED: Phase 0 architecture specifications and Exercise 1 (Cisco Packet Tracer simulation) are complete, Exercise 2 (Wireshark PCAP investigation) has its packet capture and 9 screenshots but its technical report remains in draft, and later exercises have not started.",
      problem:
        "Flat Layer-2/Layer-3 campus networks allow unprivileged user workstations to initiate Telnet/SSH sessions to router and switch management interfaces or reach restricted servers without VLAN isolation or verifiable ACL enforcement.",
      objectives: [
        "Segment a simulated enterprise topology (Cisco 2911 router R1 + Catalyst 2960 switch SW1) into VLAN 10 (Admin), VLAN 20 (Users), VLAN 30 (Server), and VLAN 99 (Blackhole) using 802.1Q router-on-a-stick trunking.",
        "Enforce Extended IPv4 ACLs (SECURE-USERS-IN and MGMT-SSH-ONLY) and SSHv2-only VTY access so only Admin-PC can manage infrastructure while User-PC is blocked with incrementing ACL deny counters.",
        "Analyze real packet captures (wireshark.pcapng) in Wireshark to inspect HTTP payloads, DNS CNAME chains, and TCP Fast Retransmission anomalies."
      ],
      architecture:
        "Exercise 1 (Simulated in Cisco Packet Tracer): Cisco 2911 Router R1 (G0/0.10, G0/0.20, G0/0.30 802.1Q subinterfaces) + Catalyst 2960 Switch SW1 with PortFast, BPDU Guard, unused ports shut down in VLAN 99, Extended ACLs, and 2,048-bit RSA SSHv2. Exercise 2 (Wireshark PCAP Analysis, Draft/Paused): Forensic analysis of wireshark.pcapng (1,073 KB) examining TCP 3-way handshakes, HTTP GET /index.html, DNS CNAME resolution, and Frame #252 TCP Fast Retransmission.",
      implementation: [
        "Authored complete Cisco IOS configurations for R1 (Exercise_1/configs/R1-running-config.txt) and SW1 (Exercise_1/configs/SW1-running-config.txt) plus the 468-line Exercise 1 technical report.",
        "Captured 21 paired positive/negative verification screenshots in Exercise 1 proving Admin-PC SSH success, User-PC SSH timeout with 44 ACL deny matches on R1, and 85 HTTP permit / 40 ICMP deny matches on R1-Server-ACL.",
        "Captured 9 Wireshark evidence screenshots in Exercise 2 (EX2-E01 through EX2-E04D) and drafted the initial sections of RIFTCIRCUIT_Exercise_2_Technical_Report_Draft.md before development was paused."
      ],
      technologies: [
        "Cisco IOS (Packet Tracer Simulation)",
        "802.1Q VLAN Trunking (VLANs 10/20/30/99)",
        "Extended IPv4 ACLs & SSHv2 VTY Control",
        "Catalyst 2960 PortFast & BPDU Guard",
        "Wireshark PCAP Analysis (TCP / DNS / HTTP)"
      ],
      evidenceNote:
        "All 6 screenshots below are genuine captures from Exercise 1 (Cisco Packet Tracer) and Exercise 2 (Wireshark wireshark.pcapng).",
      evidenceGallery: [
        {
          src: "assets/riftcircuit/E01-topology-overview.png",
          caption: "Ex 1 (E01): Cisco Packet Tracer segmented topology (R1 2911, SW1 2960, VLANs 10/20/30)."
        },
        {
          src: "assets/riftcircuit/E04-r1-access-lists.png",
          caption: "Ex 1 (E04): R1 show access-lists verifying SECURE-USERS-IN and MGMT-SSH-ONLY rules."
        },
        {
          src: "assets/riftcircuit/E06-admin-ssh-success.png",
          caption: "Ex 1 (E06): Positive control — Admin-PC (192.168.10.10) establishes SSHv2 session to R1."
        },
        {
          src: "assets/riftcircuit/E07-user-ssh-timeout.png",
          caption: "Ex 1 (E07): Negative control — User-PC (192.168.20.10) SSH attempt blocked by MGMT-SSH-ONLY."
        },
        {
          src: "assets/riftcircuit/E16-R1-Server-ACL-Deny-Counter.png",
          caption: "Ex 1 (E16): R1 ACL counters showing 85 TCP/80 permits and 40 ICMP echo-reply denies."
        },
        {
          src: "assets/riftcircuit/EX2-E04B-tcp-fast-retransmission-frame-252.png",
          caption: "Ex 2 (EX2-E04B): Wireshark Frame #252 [TCP Fast Retransmission] (Seq=1, Len=567) triggered by 3 duplicate ACKs."
        }
      ],
      testing:
        "Exercise 1 verified via 21 paired positive and negative test captures in Cisco Packet Tracer. Exercise 2 packet capture (wireshark.pcapng) inspected across 9 Wireshark captures (report currently in draft).",
      limitations: [
        "Development is currently PAUSED: Exercise 2's written report (RIFTCIRCUIT_Exercise_2_Technical_Report_Draft.md) is incomplete (Steps 1-2 drafted; Steps 3-4 and synthesis questions pending).",
        "Exercise 1 was executed in Cisco Packet Tracer simulation rather than physical Cisco router/switch hardware.",
        "Stored locally in c:\\Users\\PC\\Downloads\\HTB AND THM\\RIFTCIRCUIT and not yet published to a public GitHub repository."
      ],
      lessons:
        "A control is only verified when paired positive and negative tests prove both that authorized management traffic succeeds and that unauthorized lateral movement increments the expected ACL deny counter.",
      repository: null
    }
  }
];
deepFreeze(PROJECTS);

/* ==========================================================================
   4. RENDER FEATURED PROJECT CARDS & STATUS FILTERS
   ========================================================================== */
function getStatusBadgeHTML(status, label) {
  const safeLabel = escapeHTML(label);
  if (status === "COMPLETED") {
    return `<span class="status-badge status-completed" title="Verified Status: Completed"><span aria-hidden="true">&#10003;</span> ${safeLabel}</span>`;
  }
  if (status === "EXPERIMENTAL") {
    return `<span class="status-badge status-experimental" title="Verified Status: Experimental"><span aria-hidden="true">&#9879;</span> ${safeLabel}</span>`;
  }
  return `<span class="status-badge status-paused" title="Verified Status: Paused"><span aria-hidden="true">&#10074;&#10074;</span> ${safeLabel}</span>`;
}

function renderProjects(filterStatus = "ALL") {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const safeFilter = ALLOWED_FILTERS.has(filterStatus) ? filterStatus : "ALL";
  const filtered =
    safeFilter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.status === safeFilter);

  grid.innerHTML = filtered
    .map((proj) => {
      const safeId = escapeHTML(proj.id);
      const safeTitle = escapeHTML(proj.title);
      const safeSummary = escapeHTML(proj.summary);
      const safeAlt = escapeHTML(proj.imageAlt || "");
      const safeImg = isSafeAssetPath(proj.image) ? escapeHTML(proj.image) : "";
      const diagramSvg =
        proj.diagramKey && Object.prototype.hasOwnProperty.call(DIAGRAM_SVGS, proj.diagramKey)
          ? DIAGRAM_SVGS[proj.diagramKey]
          : "";

      const visualContent =
        proj.visualType === "screenshot" && safeImg
          ? `
          <button
            type="button"
            class="project-screenshot-btn"
            data-preview-project="${safeId}"
            aria-label="Open case study for ${safeTitle}"
          >
            <img
              src="${safeImg}"
              alt="${safeAlt}"
              class="project-screenshot"
              loading="lazy"
            >
          </button>
        `
          : `
          <button
            type="button"
            class="project-diagram-wrap"
            data-open-case="${safeId}"
            aria-label="Open case study for ${safeTitle}"
          >
            ${diagramSvg}
          </button>
        `;

      const repoAction = isSafeRepoUrl(proj.repoUrl)
        ? `
          <a
            href="${escapeHTML(proj.repoUrl)}"
            target="_blank"
            rel="noopener noreferrer"
            class="project-repo-link"
            aria-label="Open GitHub repository for ${safeTitle}"
          >
            <span>${escapeHTML(proj.repoLabel)}</span>
          </a>
        `
        : "";

      return `
        <article class="project-card ${proj.highlight ? "project-card-highlight" : ""}">
          <div class="project-visual-frame">
            ${visualContent}
          </div>

          <div class="project-body">
            <div>
              <div class="project-title-row">
                <h3 class="project-title" title="${safeTitle}">${safeTitle}</h3>
                ${getStatusBadgeHTML(proj.status, proj.statusLabel)}
              </div>
              <p class="project-summary">${safeSummary}</p>
            </div>

            <div class="project-actions">
              <button
                type="button"
                class="btn-view-details"
                data-open-case="${safeId}"
                aria-label="View full 11-section case study for ${safeTitle}"
              >
                <span>View Details</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
              ${repoAction}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function initProjectFilters() {
  const buttons = document.querySelectorAll(".filter-pill");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const rawFilter = btn.getAttribute("data-filter") || "ALL";
      const filter = ALLOWED_FILTERS.has(rawFilter) ? rawFilter : "ALL";
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderProjects(filter);
    });
  });
}

/* ==========================================================================
   5. TECHNICAL CAPABILITIES INTERACTIVE PANEL (7 Domains)
   ========================================================================== */
const CAPABILITIES_DATA = deepFreeze({
  defensive: {
    title: "Protocol & Deception Defense",
    tag: "S3-Shield \u2022 Canary-Poison \u2022 FallLine",
    summary:
      "HTTP RFC 7233 byte-range flood inspection, per-IP TCP concurrency limits, SHA-256 honeytoken deception traps, and Linux UFW / systemd remediation rules."
  },
  vuln: {
    title: "Attack-Path Modeling & Risk Prioritization",
    tag: "FallLine \u2022 Sentinel-X",
    summary:
      "Python heapq Dijkstra shortest-path modeling estimating Time-to-Compromise, CISA KEV & FIRST EPSS score enrichment, and 5x5 Likelihood x Impact risk matrices."
  },
  engineering: {
    title: "Defensive Tooling & Secure Architecture",
    tag: "FallLine \u2022 NetGuard \u2022 ArmorLLM",
    summary:
      "Modular Python CLIs and FastAPI / SQLAlchemy services with JWT auth, RBAC, SSRF input guards, append-only audit logs, and SARIF 2.1.0 / HTML / PDF exporters."
  },
  network: {
    title: "Network Segmentation & Socket Verification",
    tag: "NetGuard \u2022 FallLine \u2022 RIFTCIRCUIT",
    summary:
      "Multi-threaded 13-port TCP scanning, TLS expiry validation, targeted TCP re-probe fix verification, and simulated Cisco 802.1Q VLAN / Extended ACL hardening."
  },
  cloud: {
    title: "DNS Mail Security & Cloud Posture Checks",
    tag: "FallLine \u2022 NetGuard",
    summary:
      "Live DNS SPF (RFC 7208) and DMARC (RFC 7489) spoofing audits, exposed .env / .git web endpoint checks, and read-only AWS Security Group / S3 / IAM MFA inspection."
  },
  analysis: {
    title: "Packet Forensics & LLM Red-Team Auditing",
    tag: "RIFTCIRCUIT \u2022 ArmorLLM",
    summary:
      "Wireshark PCAP inspection (HTTP payloads, DNS CNAME chains, TCP Fast Retransmission), BloodHound AD & OWASP ZAP imports, and pre-redaction LLM leak evaluation."
  },
  automation: {
    title: "Automated Benchmarks & Remediation Generation",
    tag: "100 Passing Pytest Tests Across 3 Suites",
    summary:
      "Automated Ansible YAML playbook generation, experimental draft Terraform HCL rules for review, and deterministic pytest suites (87 in FallLine, 10 in Sentinel-X, 3 in NetGuard)."
  }
});

function selectCapability(key) {
  if (!key || !Object.prototype.hasOwnProperty.call(CAPABILITIES_DATA, key)) return;
  const data = CAPABILITIES_DATA[key];

  document.querySelectorAll(".cap-tile").forEach((tile) => {
    const active = tile.getAttribute("data-cap") === key;
    tile.classList.toggle("active", active);
    tile.setAttribute("aria-selected", active ? "true" : "false");
  });

  const titleEl = document.getElementById("cap-detail-title");
  const tagEl = document.getElementById("cap-detail-tag");
  const summaryEl = document.getElementById("cap-detail-summary");
  if (titleEl) titleEl.textContent = data.title;
  if (tagEl) tagEl.textContent = data.tag;
  if (summaryEl) summaryEl.textContent = data.summary;
}

function initCapabilitiesDeck() {
  document.querySelectorAll(".cap-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      const key = tile.getAttribute("data-cap");
      if (key) selectCapability(key);
    });
  });
}

/* ==========================================================================
   6. ENGINEERING APPROACH INTERACTIVE WORKFLOW (6 Connected Stages)
   ========================================================================== */
const APPROACH_STEPS = deepFreeze([
  {
    title: "01. Identify Exposures Across Attack Surfaces",
    desc: "Enumerate network services, DNS SPF/DMARC policies, TLS certificates, web endpoints, and prompt surfaces inside authorized target scopes."
  },
  {
    title: "02. Investigate Protocol & Graph Mechanics",
    desc: "Chain isolated findings into directed attack-path graphs (fallline/engine.py) or inspect raw packet captures (wireshark.pcapng) to trace root causes."
  },
  {
    title: "03. Validate with Paired Positive & Negative Tests",
    desc: "Reproduce behavior safely using deterministic local benchmarks (attack_lab_benchmark.py, MockBotClient, or paired allow/deny checks) before designing a fix."
  },
  {
    title: "04. Remediate at the Highest-Impact Choke Point",
    desc: "Apply targeted controls where they disrupt the most attack paths: RFC 7233 range guards, Extended ACLs, SSRF URL validators, or UFW / Ansible hardening rules."
  },
  {
    title: "05. Verify Controls Directly on the Wire",
    desc: "Never assume a control works on paper. Re-probe the TCP socket (fallline/verifier.py), inspect ACL match counters, and run automated pytest suites."
  },
  {
    title: "06. Document Evidence & Known Limitations",
    desc: "Export reproducible SARIF 2.1.0, JSON, or technical lab reports that clearly separate verified capabilities from experimental or paused components."
  }
]);

let approachInterval = null;
let currentApproachIdx = 0;

function selectApproachStep(idx, stopAuto = false) {
  if (!Number.isInteger(idx) || idx < 0 || idx >= APPROACH_STEPS.length) return;
  const step = APPROACH_STEPS[idx];
  currentApproachIdx = idx;

  if (stopAuto && approachInterval) {
    clearInterval(approachInterval);
    approachInterval = null;
  }

  document.querySelectorAll(".wf-circle-btn").forEach((btn) => {
    const bIdx = Number(btn.getAttribute("data-step"));
    btn.classList.toggle("active", bIdx === idx);
  });

  const titleEl = document.getElementById("wf-detail-title");
  const descEl = document.getElementById("wf-detail-desc");

  if (titleEl) titleEl.textContent = step.title;
  if (descEl) descEl.textContent = step.desc;
}

function initApproachCycle() {
  document.querySelectorAll(".wf-circle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-step"));
      selectApproachStep(idx, true);
    });
  });

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion) {
    approachInterval = setInterval(() => {
      const next = (currentApproachIdx + 1) % APPROACH_STEPS.length;
      selectApproachStep(next, false);
    }, 4500);
  }
}

/* ==========================================================================
   7. CASE STUDY MODAL (11 Mandatory Sections) & ABOUT DRAWER
   ========================================================================== */
let lastFocusedElement = null;

function openCaseStudy(projectId) {
  if (typeof projectId !== "string") return;
  const proj = PROJECTS.find((p) => p.id === projectId);
  if (!proj) return;

  const modal = document.getElementById("case-study-modal");
  const categoryEl = document.getElementById("modal-category");
  const titleEl = document.getElementById("modal-title");
  const bodyEl = document.getElementById("modal-body");
  if (!modal || !categoryEl || !titleEl || !bodyEl) return;

  lastFocusedElement = document.activeElement;

  categoryEl.textContent = proj.categoryLabel;
  titleEl.textContent = `${proj.title} \u2014 Technical Case Study`;

  const cs = proj.caseStudy;
  const galleryHTML =
    cs.evidenceGallery && cs.evidenceGallery.length > 0
      ? `
        <div class="cs-evidence-gallery">
          ${cs.evidenceGallery
            .filter((img) => isSafeAssetPath(img.src))
            .map(
              (img) => `
              <figure class="cs-evidence-figure">
                <img src="${escapeHTML(img.src)}" alt="${escapeHTML(img.caption)}" class="cs-evidence-img" loading="lazy">
                <figcaption class="cs-evidence-caption">${escapeHTML(img.caption)}</figcaption>
              </figure>
            `
            )
            .join("")}
        </div>
      `
      : "";

  const repoSectionHTML = isSafeRepoUrl(cs.repository)
    ? `<a href="${escapeHTML(cs.repository)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary-neon">${escapeHTML(cs.repository)} &nearr;</a>`
    : `<p class="cs-text">Local repository / lab workspace on disk (not yet published as a standalone public repository under <code>github.com/hardex001-tech</code>).</p>`;

  bodyEl.innerHTML = `
    <div class="cs-status-bar">
      ${getStatusBadgeHTML(proj.status, proj.statusLabel)}
    </div>

    <div class="case-study-grid">
      <div class="cs-section cs-full">
        <h3 class="cs-heading">1. Overview</h3>
        <p class="cs-text">${escapeHTML(cs.overview)}</p>
      </div>

      <div class="cs-section">
        <h3 class="cs-heading">2. Problem</h3>
        <p class="cs-text">${escapeHTML(cs.problem)}</p>
      </div>

      <div class="cs-section">
        <h3 class="cs-heading">3. Objectives</h3>
        <ul class="cs-list">
          ${cs.objectives.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
        </ul>
      </div>

      <div class="cs-section cs-full">
        <h3 class="cs-heading">4. Architecture</h3>
        <p class="cs-text">${escapeHTML(cs.architecture)}</p>
      </div>

      <div class="cs-section cs-full">
        <h3 class="cs-heading">5. Implementation (Personally Engineered)</h3>
        <ul class="cs-list">
          ${cs.implementation.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
        </ul>
      </div>

      <div class="cs-section">
        <h3 class="cs-heading">6. Technologies</h3>
        <ul class="cs-list">
          ${cs.technologies.map((t) => `<li>${escapeHTML(t)}</li>`).join("")}
        </ul>
      </div>

      <div class="cs-section">
        <h3 class="cs-heading">8. Testing and Validation</h3>
        <p class="cs-text">${escapeHTML(cs.testing)}</p>
      </div>

      <div class="cs-section cs-full">
        <h3 class="cs-heading">7. Evidence</h3>
        <p class="cs-text">${escapeHTML(cs.evidenceNote)}</p>
        ${galleryHTML}
      </div>

      <div class="cs-section">
        <h3 class="cs-heading">9. Limitations</h3>
        <ul class="cs-list">
          ${cs.limitations.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
        </ul>
      </div>

      <div class="cs-section">
        <h3 class="cs-heading">10. Lessons Learned</h3>
        <p class="cs-text">${escapeHTML(cs.lessons)}</p>
      </div>

      <div class="cs-section cs-full">
        <h3 class="cs-heading">11. Repository</h3>
        ${repoSectionHTML}
      </div>
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  const closeBtn = document.getElementById("modal-close-btn");
  if (closeBtn) closeBtn.focus();
}

function openAboutDrawer() {
  const modal = document.getElementById("case-study-modal");
  const categoryEl = document.getElementById("modal-category");
  const titleEl = document.getElementById("modal-title");
  const bodyEl = document.getElementById("modal-body");
  if (!modal || !categoryEl || !titleEl || !bodyEl) return;

  lastFocusedElement = document.activeElement;

  categoryEl.textContent = "ADEXPLOIT \u00B7 PRACTITIONER PROFILE";
  titleEl.textContent = "Abdulrazaq Adeyemi (AdeXploit)";

  bodyEl.innerHTML = `
    <div class="case-study-grid">
      <div class="cs-section cs-full">
        <h3 class="cs-heading">Cybersecurity Focus &amp; Engineering Philosophy</h3>
        <p class="cs-text">
          I build and investigate defensive security systems under the <strong>AdeXploit</strong> identity. My work centers on translating real-world exposure mechanics into deterministic, testable software: modeling multi-step attack paths with Dijkstra shortest-path solvers (<code>FallLine</code>), mitigating protocol-level HTTP byte-range amplification (<code>S3-Shield</code>), attributing automated credential scanners with SHA-256 honeytokens (<code>Canary-Poison</code>), auditing DNS SPF/DMARC and TLS posture (<code>NetGuard</code>), prototyping SOC risk and NIST SP 800-61 incident workflows (<code>Sentinel-X</code>), evaluating LLM endpoints against prompt injection (<code>ArmorLLM</code>), and validating network segmentation with Cisco IOS ACLs and Wireshark PCAP forensics (<code>RIFTCIRCUIT</code>).
        </p>
      </div>

      <div class="cs-section">
        <h3 class="cs-heading">Core Technical Stack</h3>
        <ul class="cs-list">
          <li><strong>Languages &amp; Frameworks:</strong> Python 3.11+, FastAPI, SQLAlchemy, React 19, TypeScript, SQLite, Bash</li>
          <li><strong>Security &amp; Network Analysis:</strong> Wireshark PCAP analysis, Cisco IOS VLANs &amp; Extended ACLs, TCP/TLS socket programming, SPF/DMARC DNS validation</li>
          <li><strong>Standards &amp; Integrations:</strong> CISA KEV, FIRST EPSS, SARIF 2.1.0, NIST SP 800-61, BloodHound AD JSON, OWASP ZAP / Burp XML</li>
        </ul>
      </div>

      <div class="cs-section">
        <h3 class="cs-heading">Verification &amp; Honesty Standard</h3>
        <ul class="cs-list">
          <li>Every project carries an evidence-backed status badge (<code>COMPLETED</code>, <code>EXPERIMENTAL</code>, or <code>PAUSED</code>).</li>
          <li>100 automated <code>pytest</code> tests verified passing across <code>FallLine</code> (87), <code>Sentinel-X</code> (10), and <code>NetGuard</code> (3), plus 13 unit tests on disk in <code>ArmorLLM</code>.</li>
          <li>Known limitations, simulation boundaries, and unfinished modules are disclosed transparently inside every project case study.</li>
        </ul>
      </div>
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  const closeBtn = document.getElementById("modal-close-btn");
  if (closeBtn) closeBtn.focus();
}

function closeModal() {
  const modal = document.getElementById("case-study-modal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function initModalHandlers() {
  document.addEventListener("click", (e) => {
    const caseBtn = e.target.closest("[data-open-case]");
    if (caseBtn) {
      const id = caseBtn.getAttribute("data-open-case");
      if (id) openCaseStudy(id);
      return;
    }

    const previewBtn = e.target.closest("[data-preview-project]");
    if (previewBtn) {
      const id = previewBtn.getAttribute("data-preview-project");
      if (id) openCaseStudy(id);
      return;
    }
  });

  const aboutBtn = document.getElementById("about-learn-more-btn");
  if (aboutBtn) {
    aboutBtn.addEventListener("click", openAboutDrawer);
  }

  const closeBtn = document.getElementById("modal-close-btn");
  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  const modal = document.getElementById("case-study-modal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

/* ==========================================================================
   8. NAVIGATION, MOBILE MENU & CLIPBOARD COPY
   ========================================================================== */
function initNavigation() {
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const navLinks = document.querySelectorAll(".nav-link[data-nav-section]");
  const sectionIds = ["home", "projects", "capabilities", "approach", "about", "contact"];

  window.addEventListener(
    "scroll",
    () => {
      const scrollPos = window.scrollY + 180;
      let activeId = "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPos >= top) {
            activeId = id;
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 80) {
        activeId = "contact";
      }

      navLinks.forEach((link) => {
        const target = link.getAttribute("data-nav-section");
        link.classList.toggle("active", target === activeId);
      });
    },
    { passive: true }
  );
}

function initContactCopy() {
  const btn = document.getElementById("copy-email-btn");
  const feedback = document.getElementById("copy-feedback");
  if (!btn || !feedback) return;

  btn.addEventListener("click", async () => {
    const email = "hardexmarley340@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      feedback.textContent = "Copied!";
    } catch (_err) {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      feedback.textContent = "Copied!";
    }
    setTimeout(() => {
      feedback.textContent = "";
    }, 2600);
  });
}

/* ==========================================================================
   INITIALIZE PORTFOLIO APPLICATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderProjects("ALL");
  initProjectFilters();
  initHeroRoleTypewriter();
  initWorkstationTerminal();
  initTechnicalSnippetTicker();
  initCapabilitiesDeck();
  initApproachCycle();
  initModalHandlers();
  initNavigation();
  initContactCopy();
});
