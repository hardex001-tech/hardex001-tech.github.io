"use strict";

/* ==========================================================================
   AdeXploit | Executive Dark Editorial & Verified Project Engine
   Owner: Abdulrazaq Adeyemi
   Security Note: Zero inline style mutations (strict CSP compatible).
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

function prefersReducedMotion() {
  return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}

const ALLOWED_FILTERS = Object.freeze(new Set(["ALL", "COMPLETED", "EXPERIMENTAL", "PAUSED"]));

/* ==========================================================================
   ARCHITECTURAL SVG DIAGRAMS (Editorial Slate, Warm Ivory & Muted Brass)
   ========================================================================== */
const DIAGRAM_SVGS = deepFreeze({
  netguard: `
    <svg class="project-diagram-svg" viewBox="0 0 420 200" role="img" aria-label="NetGuard Domain and Port Auditor architecture">
      <defs>
        <radialGradient id="ngGlow" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stop-color="#B08D57" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#0D121B" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="420" height="200" fill="#0D121B"/>
      <circle cx="210" cy="100" r="98" fill="url(#ngGlow)"/>
      <g stroke="#3A4654" stroke-width="0.8" opacity="0.38">
        <line x1="0" y1="50" x2="420" y2="50"/>
        <line x1="0" y1="100" x2="420" y2="100"/>
        <line x1="0" y1="150" x2="420" y2="150"/>
        <line x1="105" y1="0" x2="105" y2="200"/>
        <line x1="210" y1="0" x2="210" y2="200"/>
        <line x1="315" y1="0" x2="315" y2="200"/>
      </g>
      <g stroke="#B08D57" stroke-width="1.2" stroke-opacity="0.58" fill="none">
        <line x1="72" y1="58" x2="170" y2="88"/>
        <line x1="72" y1="142" x2="170" y2="112"/>
        <line x1="348" y1="58" x2="250" y2="88"/>
        <line x1="348" y1="142" x2="250" y2="112"/>
      </g>
      <g fill="#C7A96B">
        <circle cx="72" cy="58" r="3.5"/>
        <circle cx="72" cy="142" r="3.5"/>
        <circle cx="348" cy="58" r="3.5"/>
        <circle cx="348" cy="142" r="3.5"/>
      </g>
      <rect x="166" y="62" width="88" height="76" rx="6" fill="#1F2937" stroke="#B08D57" stroke-width="1.5"/>
      <text x="210" y="96" text-anchor="middle" fill="#F1F0EA" font-family="Manrope, sans-serif" font-size="12" font-weight="700">NetGuard</text>
      <text x="210" y="114" text-anchor="middle" fill="#C7A96B" font-family="JetBrains Mono, monospace" font-size="9">CLI Auditor</text>
      <text x="72" y="43" text-anchor="middle" fill="#A7ADB5" font-family="JetBrains Mono, monospace" font-size="9.5">SPF / DMARC</text>
      <text x="72" y="162" text-anchor="middle" fill="#A7ADB5" font-family="JetBrains Mono, monospace" font-size="9.5">13-Port TCP</text>
      <text x="348" y="43" text-anchor="middle" fill="#A7ADB5" font-family="JetBrains Mono, monospace" font-size="9.5">TLS Expiry</text>
      <text x="348" y="162" text-anchor="middle" fill="#A7ADB5" font-family="JetBrains Mono, monospace" font-size="9.5">JSON Report</text>
    </svg>
  `,
  sentinelx: `
    <svg class="project-diagram-svg" viewBox="0 0 420 200" role="img" aria-label="Sentinel-X SOC Risk and Incident Prototype architecture">
      <defs>
        <radialGradient id="sxGlow" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stop-color="#B08D57" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#0D121B" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="420" height="200" fill="#0D121B"/>
      <circle cx="210" cy="96" r="96" fill="url(#sxGlow)"/>
      <g stroke="#3A4654" stroke-width="1.1" opacity="0.85">
        <line x1="125" y1="62" x2="205" y2="52"/>
        <line x1="125" y1="62" x2="175" y2="112"/>
        <line x1="205" y1="52" x2="285" y2="72"/>
        <line x1="205" y1="52" x2="235" y2="122"/>
        <line x1="175" y1="112" x2="235" y2="122"/>
        <line x1="285" y1="72" x2="235" y2="122"/>
        <line x1="125" y1="62" x2="95" y2="126"/>
        <line x1="95" y1="126" x2="175" y2="112"/>
        <line x1="285" y1="72" x2="325" y2="126"/>
        <line x1="235" y1="122" x2="325" y2="126"/>
      </g>
      <g fill="#1F2937" stroke="#B08D57" stroke-width="1.5">
        <circle cx="125" cy="62" r="12"/>
        <circle cx="205" cy="52" r="14"/>
        <circle cx="285" cy="72" r="12"/>
        <circle cx="175" cy="112" r="11"/>
        <circle cx="235" cy="122" r="14" stroke="#C7A96B"/>
        <circle cx="95" cy="126" r="10" stroke="#6F8F78"/>
        <circle cx="325" cy="126" r="10"/>
      </g>
      <g fill="#F1F0EA">
        <circle cx="125" cy="62" r="3"/>
        <circle cx="205" cy="52" r="3.5" fill="#C7A96B"/>
        <circle cx="285" cy="72" r="3"/>
        <circle cx="175" cy="112" r="3"/>
        <circle cx="235" cy="122" r="4" fill="#C7A96B"/>
      </g>
      <text x="210" y="176" text-anchor="middle" fill="#A7ADB5" font-family="JetBrains Mono, monospace" font-size="10">5x5 Risk Matrix &bull; CVE / NIST SP 800-61</text>
    </svg>
  `,
  armorllm: `
    <svg class="project-diagram-svg" viewBox="0 0 420 200" role="img" aria-label="ArmorLLM Prompt-Injection Evaluator architecture">
      <defs>
        <radialGradient id="alGlow" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stop-color="#B08D57" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#0D121B" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="420" height="200" fill="#0D121B"/>
      <circle cx="210" cy="100" r="96" fill="url(#alGlow)"/>
      <g stroke="#B08D57" stroke-width="1.3" fill="none" stroke-opacity="0.65">
        <path d="M 118 100 L 156 100"/>
        <path d="M 264 100 L 302 100"/>
      </g>
      <rect x="28" y="68" width="90" height="64" rx="6" fill="#1F2937" stroke="#3A4654" stroke-width="1.3"/>
      <text x="73" y="95" text-anchor="middle" fill="#F1F0EA" font-family="Manrope, sans-serif" font-size="11" font-weight="700">12 YAML</text>
      <text x="73" y="112" text-anchor="middle" fill="#A7ADB5" font-family="JetBrains Mono, monospace" font-size="9">Probe Suites</text>

      <rect x="156" y="56" width="108" height="88" rx="7" fill="#1F2937" stroke="#C7A96B" stroke-width="1.6"/>
      <text x="210" y="84" text-anchor="middle" fill="#F1F0EA" font-family="Manrope, sans-serif" font-size="12" font-weight="700">ArmorLLM</text>
      <text x="210" y="103" text-anchor="middle" fill="#C7A96B" font-family="JetBrains Mono, monospace" font-size="9">Pre-Redaction</text>
      <text x="210" y="119" text-anchor="middle" fill="#A7ADB5" font-family="JetBrains Mono, monospace" font-size="9">Leak Evaluator</text>

      <rect x="302" y="68" width="90" height="64" rx="6" fill="#1F2937" stroke="#6F8F78" stroke-width="1.3"/>
      <text x="347" y="95" text-anchor="middle" fill="#F1F0EA" font-family="Manrope, sans-serif" font-size="11" font-weight="700">Scorecard</text>
      <text x="347" y="112" text-anchor="middle" fill="#9DC0A6" font-family="JetBrains Mono, monospace" font-size="9">Prompt Guard</text>
    </svg>
  `
});

/* ==========================================================================
   0. SUBTLE INITIAL LOADER (< 1.1s, First Visit in Session Only)
   ========================================================================== */
function initSiteLoader() {
  if (prefersReducedMotion()) return;

  let alreadyVisited = false;
  try {
    alreadyVisited = sessionStorage.getItem("adexploit_visited") === "1";
    sessionStorage.setItem("adexploit_visited", "1");
  } catch (_err) {
    alreadyVisited = false;
  }

  if (alreadyVisited) return;

  document.body.classList.add("loader-active");
  window.setTimeout(() => {
    document.body.classList.remove("loader-active");
  }, 1120);
}

/* ==========================================================================
   1. HERO ROTATING PROFESSIONAL IDENTITY TYPEWRITER
   ========================================================================== */
const HERO_ROLES = deepFreeze([
  "Cybersecurity Engineer",
  "Security Researcher",
  "Security Automation Builder",
  "Defensive Security Practitioner"
]);

function initHeroRoleTypewriter() {
  const el = document.getElementById("hero-role-typewriter");
  if (!el) return;

  if (prefersReducedMotion()) {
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
        window.setTimeout(tick, 2400);
        return;
      }
      window.setTimeout(tick, 64);
    } else {
      charIdx--;
      el.textContent = currentPhrase.slice(0, charIdx);
      if (charIdx <= 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % HERO_ROLES.length;
        window.setTimeout(tick, 380);
        return;
      }
      window.setTimeout(tick, 32);
    }
  }

  window.setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2600);
}

/* ==========================================================================
   2. SUBTLE ANIMATED TECHNICAL INTERFACE LABEL & HERO STAGE PARALLAX
   ========================================================================== */
const DISCIPLINE_CYCLE_LABELS = deepFreeze([
  "Researching...",
  "Validating...",
  "Engineering...",
  "Verifying...",
  "Documenting..."
]);

function initTechnicalCycleLabel() {
  const labelEl = document.getElementById("technical-cycle-label");
  if (!labelEl) return;

  if (prefersReducedMotion()) {
    labelEl.textContent = DISCIPLINE_CYCLE_LABELS[0];
    return;
  }

  let idx = 0;
  window.setInterval(() => {
    labelEl.classList.add("is-swapping");
    window.setTimeout(() => {
      idx = (idx + 1) % DISCIPLINE_CYCLE_LABELS.length;
      labelEl.textContent = DISCIPLINE_CYCLE_LABELS[idx];
      labelEl.classList.remove("is-swapping");
    }, 240);
  }, 3400);
}

function initHeroVisualStage() {
  const stage = document.getElementById("hero-visual-stage");
  const target = document.getElementById("hero-parallax-target");
  if (!stage || !target || prefersReducedMotion()) return;

  // Pause hero SVG/3D animations when scrolled out of viewport
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          stage.classList.toggle("is-offscreen", !entry.isIntersecting);
        });
      },
      { threshold: 0.05 }
    );
    obs.observe(stage);
  }

  // Subtle CSP-safe quadrant parallax via data-tilt attribute
  stage.addEventListener(
    "pointermove",
    (e) => {
      const rect = stage.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const relY = (e.clientY - rect.top) / Math.max(rect.height, 1);
      const horiz = relX < 0.42 ? "w" : relX > 0.58 ? "e" : "";
      const vert = relY < 0.42 ? "n" : relY > 0.58 ? "s" : "";
      const quad = vert && horiz ? vert + horiz : "center";
      if (target.getAttribute("data-tilt") !== quad) {
        target.setAttribute("data-tilt", quad);
      }
    },
    { passive: true }
  );

  stage.addEventListener(
    "pointerleave",
    () => {
      target.setAttribute("data-tilt", "center");
    },
    { passive: true }
  );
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
          caption: "Ex 1 (E06): Positive control, Admin-PC (192.168.10.10) establishes SSHv2 session to R1."
        },
        {
          src: "assets/riftcircuit/E07-user-ssh-timeout.png",
          caption: "Ex 1 (E07): Negative control, User-PC (192.168.20.10) SSH attempt blocked by MGMT-SSH-ONLY."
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
   4. INFINITE HORIZONTAL PROJECT RAIL & STATUS FILTERS
   ========================================================================== */
function getStatusBadgeHTML(status, label) {
  const safeLabel = escapeHTML(label);
  if (status === "COMPLETED") {
    return `<span class="status-badge status-completed" title="Verified Status: Completed"><span class="status-dot" aria-hidden="true"></span>${safeLabel}</span>`;
  }
  if (status === "EXPERIMENTAL") {
    return `<span class="status-badge status-experimental" title="Verified Status: Experimental"><span class="status-dot" aria-hidden="true"></span>${safeLabel}</span>`;
  }
  return `<span class="status-badge status-paused" title="Verified Status: Paused"><span class="status-dot" aria-hidden="true"></span>${safeLabel}</span>`;
}

function buildProjectCardHTML(proj, isClone = false) {
  const safeId = escapeHTML(proj.id);
  const safeTitle = escapeHTML(proj.title);
  const safeSummary = escapeHTML(proj.summary);
  const safeAlt = escapeHTML(proj.imageAlt || "");
  const safeImg = isSafeAssetPath(proj.image) ? escapeHTML(proj.image) : "";
  const tabAttr = isClone ? ' tabindex="-1"' : "";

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
          aria-label="Open case study for ${safeTitle}"${tabAttr}
        >
          <img
            src="${safeImg}"
            alt="${isClone ? "" : safeAlt}"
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
          aria-label="Open case study for ${safeTitle}"${tabAttr}
        >
          ${diagramSvg}
        </button>
      `;

  const techPillsHTML = (proj.caseStudy.technologies || [])
    .slice(0, 3)
    .map((tech) => `<span class="tech-pill">${escapeHTML(tech)}</span>`)
    .join("");

  const repoAction = isSafeRepoUrl(proj.repoUrl)
    ? `
        <a
          href="${escapeHTML(proj.repoUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="project-repo-link"
          aria-label="Open GitHub repository for ${safeTitle}"${tabAttr}
        >
          <span>${escapeHTML(proj.repoLabel)}</span>
        </a>
      `
    : `<span class="project-local-note">${escapeHTML(proj.repoLabel || "Local Lab")}</span>`;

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
          <div class="project-tech-pills">
            ${techPillsHTML}
          </div>
        </div>

        <div class="project-actions">
          <button
            type="button"
            class="btn-view-details"
            data-open-case="${safeId}"
            aria-label="View full 11-section case study for ${safeTitle}"${tabAttr}
          >
            <span>View Details</span>
            <span class="details-arrow" aria-hidden="true">&rarr;</span>
          </button>
          ${repoAction}
        </div>
      </div>
    </article>
  `;
}

function renderProjects(filterStatus = "ALL") {
  const viewport = document.getElementById("projects-rail-viewport");
  const track = document.getElementById("projects-rail-track");
  const railLabel = document.getElementById("rail-state-label");
  if (!viewport || !track) return;

  const safeFilter = ALLOWED_FILTERS.has(filterStatus) ? filterStatus : "ALL";
  const filtered =
    safeFilter === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.status === safeFilter);

  const useStaticSingle = filtered.length <= 1 || prefersReducedMotion();

  if (useStaticSingle && filtered.length <= 1) {
    viewport.classList.add("is-single-view");
    track.className = "projects-rail-track is-static-grid";
    track.innerHTML = filtered.map((proj) => buildProjectCardHTML(proj, false)).join("");
    if (railLabel) railLabel.textContent = "Filtered View \u00B7 1 Project";
    return;
  }

  viewport.classList.remove("is-single-view");

  // Build primary accessible sequence; pad short filtered sets (e.g. 2 cards) inside
  // each half with aria-hidden clones so -50% marquee always exceeds wide viewports
  const primaryCards = filtered.map((proj) => buildProjectCardHTML(proj, false)).join("");
  const padCloneCards =
    filtered.length < 4
      ? filtered.map((proj) => buildProjectCardHTML(proj, true)).join("")
      : "";

  const halfOneInner = padCloneCards
    ? `${primaryCards}<div class="rail-sequence rail-sequence-clone" aria-hidden="true" inert>${padCloneCards}</div>`
    : primaryCards;

  const fullCloneCards = (filtered.length < 4 ? [...filtered, ...filtered] : filtered)
    .map((proj) => buildProjectCardHTML(proj, true))
    .join("");

  track.className = `projects-rail-track is-marquee${safeFilter !== "ALL" ? " speed-filtered" : ""}`;
  track.innerHTML = `
    <div class="rail-sequence">${halfOneInner}</div>
    <div class="rail-sequence rail-sequence-clone" aria-hidden="true" inert>${fullCloneCards}</div>
  `;

  if (railLabel) {
    railLabel.textContent = prefersReducedMotion()
      ? "Scroll Horizontally to Browse"
      : "Ambient Rail \u00B7 Hover to Pause";
  }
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

function initProjectRailControls() {
  const viewport = document.getElementById("projects-rail-viewport");
  const stateDot = document.getElementById("rail-state-dot");
  const stateLabel = document.getElementById("rail-state-label");
  if (!viewport) return;

  function setPausedUI(paused) {
    if (viewport.classList.contains("is-single-view") || prefersReducedMotion()) return;
    viewport.classList.toggle("is-paused", paused);
    if (stateDot) stateDot.classList.toggle("is-paused", paused);
    if (stateLabel) {
      stateLabel.textContent = paused
        ? "Rail Paused \u00B7 Select Case Study"
        : "Ambient Rail \u00B7 Hover to Pause";
    }
  }

  viewport.addEventListener("mouseenter", () => setPausedUI(true));
  viewport.addEventListener("mouseleave", () => setPausedUI(false));
  viewport.addEventListener("focusin", () => setPausedUI(true));
  viewport.addEventListener("focusout", (e) => {
    if (!viewport.contains(e.relatedTarget)) {
      setPausedUI(false);
    }
  });

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          viewport.classList.toggle("is-offscreen", !entry.isIntersecting);
        });
      },
      { threshold: 0.02 }
    );
    obs.observe(viewport);
  }
}

/* ==========================================================================
   5. TECHNICAL CAPABILITIES INTERACTIVE MATRIX (7 Domains)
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

  const cardEl = document.getElementById("cap-detail-readout");
  const titleEl = document.getElementById("cap-detail-title");
  const tagEl = document.getElementById("cap-detail-tag");
  const summaryEl = document.getElementById("cap-detail-summary");

  if (cardEl && !prefersReducedMotion()) {
    cardEl.classList.add("is-updating");
    window.setTimeout(() => {
      if (titleEl) titleEl.textContent = data.title;
      if (tagEl) tagEl.textContent = data.tag;
      if (summaryEl) summaryEl.textContent = data.summary;
      cardEl.classList.remove("is-updating");
    }, 120);
  } else {
    if (titleEl) titleEl.textContent = data.title;
    if (tagEl) tagEl.textContent = data.tag;
    if (summaryEl) summaryEl.textContent = data.summary;
  }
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
   6. ENGINEERING APPROACH - Scroll-Driven 6-Stage Workflow & Line Drawing
   ========================================================================== */
const APPROACH_STEPS = deepFreeze([
  {
    code: "STAGE 01 \u00B7 IDENTIFY",
    desc: "Enumerate network services, DNS SPF/DMARC policies, TLS certificates, web endpoints, and prompt surfaces inside authorized target scopes."
  },
  {
    code: "STAGE 02 \u00B7 INVESTIGATE",
    desc: "Chain isolated findings into directed attack-path graphs (fallline/engine.py) or inspect raw packet captures (wireshark.pcapng) to trace root causes."
  },
  {
    code: "STAGE 03 \u00B7 VALIDATE",
    desc: "Reproduce behavior safely using deterministic local benchmarks (attack_lab_benchmark.py, MockBotClient, or paired allow/deny checks) before designing a fix."
  },
  {
    code: "STAGE 04 \u00B7 REMEDIATE",
    desc: "Apply targeted controls where they disrupt the most attack paths: RFC 7233 range guards, Extended ACLs, SSRF URL validators, or UFW / Ansible hardening rules."
  },
  {
    code: "STAGE 05 \u00B7 VERIFY",
    desc: "Never assume a control works on paper. Re-probe the TCP socket (fallline/verifier.py), inspect ACL match counters, and run automated pytest suites."
  },
  {
    code: "STAGE 06 \u00B7 DOCUMENT",
    desc: "Export reproducible SARIF 2.1.0, JSON, or technical lab reports that clearly separate verified capabilities from experimental or paused components."
  }
]);

function setActiveApproachStage(activeIdx) {
  if (!Number.isInteger(activeIdx) || activeIdx < 0 || activeIdx >= APPROACH_STEPS.length) return;
  const step = APPROACH_STEPS[activeIdx];

  document.querySelectorAll(".approach-stage").forEach((stageEl) => {
    const sIdx = Number(stageEl.getAttribute("data-stage-index"));
    stageEl.classList.toggle("is-active", sIdx === activeIdx);
    stageEl.classList.toggle("is-passed", sIdx < activeIdx);
    const btn = stageEl.querySelector(".stage-trigger");
    if (btn) {
      if (sIdx === activeIdx) {
        btn.setAttribute("aria-current", "step");
      } else {
        btn.removeAttribute("aria-current");
      }
    }
  });

  const liveStageEl = document.getElementById("approach-live-stage");
  const liveSummaryEl = document.getElementById("approach-live-summary");
  if (liveStageEl) liveStageEl.textContent = step.code;
  if (liveSummaryEl) liveSummaryEl.textContent = step.desc;
}

function initApproachWorkflow() {
  const timeline = document.getElementById("approach-timeline");
  const railFill = document.getElementById("timeline-rail-fill");
  const stageEls = Array.from(document.querySelectorAll(".approach-stage"));
  if (!timeline || stageEls.length === 0) return;

  let manualOverrideUntil = 0;

  stageEls.forEach((stageEl) => {
    const btn = stageEl.querySelector(".stage-trigger");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-step"));
      manualOverrideUntil = Date.now() + 2600;
      setActiveApproachStage(idx);
      if (railFill) {
        const bucket = Math.round(((idx + 1) / stageEls.length) * 20);
        railFill.setAttribute("data-progress", String(Math.min(20, Math.max(0, bucket))));
      }
    });
  });

  if (prefersReducedMotion()) {
    if (railFill) railFill.setAttribute("data-progress", "20");
    return;
  }

  let ticking = false;
  function updateOnScroll() {
    ticking = false;
    const rect = timeline.getBoundingClientRect();
    const viewH = window.innerHeight || 800;
    const anchorY = viewH * 0.45;

    const rawRatio = (anchorY - rect.top) / Math.max(rect.height, 1);
    const clamped = Math.min(1, Math.max(0, rawRatio));
    const bucket = Math.round(clamped * 20);

    if (railFill) {
      railFill.setAttribute("data-progress", String(bucket));
    }

    if (Date.now() < manualOverrideUntil) return;

    let closestIdx = 0;
    let bestDist = Infinity;
    stageEls.forEach((el, idx) => {
      const sRect = el.getBoundingClientRect();
      const center = sRect.top + sRect.height * 0.4;
      const dist = Math.abs(center - anchorY);
      if (dist < bestDist) {
        bestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveApproachStage(closestIdx);
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );

  updateOnScroll();
}

/* ==========================================================================
   7. SCROLL-TRIGGERED SECTION & STAGE CHOREOGRAPHY
   ========================================================================== */
function initScrollReveals() {
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("js-motion");

  const revealTargets = document.querySelectorAll(".reveal-on-scroll, .approach-stage");
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (entry.target.classList.contains("approach-stage")) {
          entry.target.classList.add("is-revealed");
        } else {
          entry.target.classList.add("is-visible");
        }
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
  );

  revealTargets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   8. CASE STUDY MODAL (11 Mandatory Sections) & ABOUT DRAWER WITH SMOOTH TRANSITIONS
   ========================================================================== */
let lastFocusedElement = null;
let closeTimerId = null;

function showModalDialog(modal) {
  if (closeTimerId) {
    window.clearTimeout(closeTimerId);
    closeTimerId = null;
  }
  modal.classList.remove("is-closing");
  modal.hidden = false;
  document.body.classList.add("modal-open");

  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      modal.classList.add("is-open");
    });
  });

  const closeBtn = document.getElementById("modal-close-btn");
  if (closeBtn) closeBtn.focus();
}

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
  titleEl.textContent = `${proj.title}: Technical Case Study`;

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
    ? `<a href="${escapeHTML(cs.repository)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${escapeHTML(cs.repository)} &nearr;</a>`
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

      <div class="cs-section cs-full">
        <h3 class="cs-heading">6. Technologies</h3>
        <ul class="cs-list">
          ${cs.technologies.map((t) => `<li>${escapeHTML(t)}</li>`).join("")}
        </ul>
      </div>

      <div class="cs-section cs-full">
        <h3 class="cs-heading">7. Evidence</h3>
        <p class="cs-text">${escapeHTML(cs.evidenceNote)}</p>
        ${galleryHTML}
      </div>

      <div class="cs-section cs-full">
        <h3 class="cs-heading">8. Testing and Validation</h3>
        <p class="cs-text">${escapeHTML(cs.testing)}</p>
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

  bodyEl.scrollTop = 0;
  showModalDialog(modal);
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

  bodyEl.scrollTop = 0;
  showModalDialog(modal);
}

function closeModal() {
  const modal = document.getElementById("case-study-modal");
  if (!modal || modal.hidden) return;

  if (prefersReducedMotion()) {
    modal.classList.remove("is-open", "is-closing");
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    return;
  }

  modal.classList.remove("is-open");
  modal.classList.add("is-closing");

  closeTimerId = window.setTimeout(() => {
    modal.hidden = true;
    modal.classList.remove("is-closing");
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }, 260);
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

    const noteBtn = e.target.closest("[data-open-note]");
    if (noteBtn) {
      const noteId = noteBtn.getAttribute("data-open-note");
      if (noteId) openFieldNote(noteId);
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
   9. NAVIGATION, MOBILE MENU & CLIPBOARD COPY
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
  const sectionTrackOrder = [
    { id: "home", nav: "home" },
    { id: "projects", nav: "projects" },
    { id: "architecture", nav: "architecture" },
    { id: "evidence", nav: "architecture" },
    { id: "capabilities", nav: "capabilities" },
    { id: "approach", nav: "capabilities" },
    { id: "field-notes", nav: "field-notes" },
    { id: "about", nav: "about" },
    { id: "contact", nav: "contact" }
  ];
  let scrollTicking = false;

  function updateActiveNav() {
    scrollTicking = false;
    const scrollPos = window.scrollY + 200;
    let activeNav = "home";

    for (const item of sectionTrackOrder) {
      const el = document.getElementById(item.id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (scrollPos >= top) {
          activeNav = item.nav;
        }
      }
    }

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 80) {
      activeNav = "contact";
    }

    navLinks.forEach((link) => {
      const target = link.getAttribute("data-nav-section");
      link.classList.toggle("active", target === activeNav);
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateActiveNav);
      }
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
      feedback.textContent = "Copied";
    } catch (_err) {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      feedback.textContent = "Copied";
    }
    window.setTimeout(() => {
      feedback.textContent = "";
    }, 2600);
  });
}

/* ==========================================================================
   10. SYSTEM ARCHITECTURE & VERIFICATION INSPECTOR (Option 2)
   ========================================================================== */
const ARCH_BLUEPRINTS = deepFreeze({
  fallline: {
    caseId: "fallline",
    canvasTitle: "FallLine v3.5: Attack-Path & Socket Verification Pipeline",
    defaultNode: 2,
    boundaries: [
      "Draft Terraform HCL output in fallline/iac_generator.py requires operator review before terraform apply.",
      "Falls back cleanly to Python standard-library socket connect probes when nmap is absent on the host.",
      "AWS Security Group, S3 ACL, and IAM MFA checks operate strictly in read-only mode via boto3."
    ],
    nodes: [
      {
        code: "01",
        name: "scope.yaml Gate",
        role: "Authorization & Audit",
        module: "fallline/db.py & scope.yaml",
        method: "Validates explicit target authorization scope and records an append-only audit entry before any probe runs.",
        verification: "Scope-bypass negative tests verified in automated pytest suite."
      },
      {
        code: "02",
        name: "Exposure Collectors",
        role: "Multi-Vector Ingestion",
        module: "fallline/domain_scanner.py & cloud_scanner.py",
        method: "Collects TCP service states, live DNS SPF/DMARC records, web .env/.git checks, AWS posture, and BloodHound/ZAP imports.",
        verification: "Tested across test_domain_scanner.py and Kali -> Metasploitable 3 lab run."
      },
      {
        code: "03",
        name: "heapq Dijkstra Solver",
        role: "Choke-Point Graph Engine",
        module: "fallline/engine.py",
        method: "Models exposures as directed graph edges, computes shortest Time-to-Compromise (TTC), and ranks choke points by path disruption.",
        verification: "87 Pytest assertions passing across 6 test modules (11.46s)."
      },
      {
        code: "04",
        name: "Ansible Remediation",
        role: "Automated Hardening",
        module: "fallline/remediation.py & iac_generator.py",
        method: "Generates targeted Linux UFW and systemd hardening commands, Ansible YAML playbooks, and review-gated Terraform drafts.",
        verification: "Validated in test_remediation_iac.py unit checks."
      },
      {
        code: "05",
        name: "TCP Socket Re-Probe",
        role: "Wire-Level Confirmation",
        module: "fallline/verifier.py & exporter.py",
        method: "Executes a direct TCP connect re-probe against host:port and transitions SQLite state to FIXED_VERIFIED only when closed.",
        verification: "Exports verified state to SARIF 2.1.0, HTML, PDF, and CSV."
      }
    ]
  },
  "s3-shield": {
    caseId: "s3-shield",
    canvasTitle: "S3-Shield: HTTP RFC 7233 & TCP Burst Defense Pipeline",
    defaultNode: 1,
    boundaries: [
      "Experimental localhost research proxy built on Python standard-library http.server, not a production C/Rust edge proxy.",
      "Per-IP socket concurrency and burst counters live in single-process memory rather than a distributed store."
    ],
    nodes: [
      {
        code: "01",
        name: "TCP Concurrency Guard",
        role: "Socket Burst Limiter",
        module: "src/s3_shield.py",
        method: "Tracks active per-IP TCP sockets and request rates at accept time, returning HTTP 429 when flood thresholds trigger.",
        verification: "Dropped 15 of 22 rapid flood sockets with HTTP 429 in attack_lab_benchmark.py."
      },
      {
        code: "02",
        name: "RFC 7233 Range Inspector",
        role: "Amplification Blocker",
        module: "src/s3_shield.py :: inspect_range_header()",
        method: "Parses incoming HTTP Range headers and rejects overlapping or excessive multipart byte-range segments with HTTP 416.",
        verification: "Reduced 38.94x amplification (57,852 bytes) to HTTP 416 (0 origin bytes leaked)."
      },
      {
        code: "03",
        name: "Crawler & Path Filter",
        role: "Sensitive File Shield",
        module: "src/s3_shield.py",
        method: "Blocks blank User-Agent scanners, /s3-robot-trap robots.txt violations, and /.env or /backup.bkp probes with HTTP 403.",
        verification: "100% block rate on Vectors 3 and 4 in local benchmark harness."
      },
      {
        code: "04",
        name: "Origin Forwarder",
        role: "Clean Upstream Relay",
        module: "src/vulnerable_origin.py (Lab Target)",
        method: "Relays only validated requests to the upstream localhost origin server without leaking amplified byte payloads.",
        verification: "Side-by-side comparison against unprotected 149-line origin server."
      },
      {
        code: "05",
        name: "OTX Telemetry Export",
        role: "Benchmark Evidence",
        module: "attack_lab_benchmark.py",
        method: "Measures exact byte-amplification deltas across all four attack vectors and writes structured pulse indicators.",
        verification: "Captured in assets/s3-shield-proof.png and threats/otx_botnet_exposer_pulse.json."
      }
    ]
  },
  "canary-poison": {
    caseId: "canary-poison",
    canvasTitle: "Canary-Poison: Two-Stage SHA-256 Honeytoken Attribution Flow",
    defaultNode: 1,
    boundaries: [
      "Experimental localhost two-stage simulation using X-Forwarded-For headers to model distinct scanner and operator IPs.",
      "Built as a controlled attribution workflow prototype rather than an internet-exposed production honeypot."
    ],
    nodes: [
      {
        code: "01",
        name: "Sensitive Path Trap",
        role: "Stage-1 Probe Listener",
        module: "src/deception_server.py",
        method: "Intercepts automated reconnaissance requests targeting /.env, /.env.backup, /db_backup.sql, and /.git/config.",
        verification: "Records Stage-1 proxy IP, User-Agent, and requested path."
      },
      {
        code: "02",
        name: "SHA-256 Canary Mint",
        role: "Dynamic Decoy Builder",
        module: "src/canary_generator.py",
        method: "Mints a unique per-request SHA-256 token embedded inside realistic AWS/Stripe decoy configs and an auth verify URL.",
        verification: "Generated unique per-request tokens in deception_benchmark.py."
      },
      {
        code: "03",
        name: "Decoy Delivery",
        role: "Silent HTTP 200 Serve",
        module: "src/deception_server.py",
        method: "Returns plausible configuration payloads instead of HTTP 403 so automated harvesters store the seeded credentials.",
        verification: "Verified across /.env.backup and /db_backup.sql simulation vectors."
      },
      {
        code: "04",
        name: "Callback Listener",
        role: "Stage-2 Validation Catch",
        module: "src/deception_server.py (/api/v1/auth/verify)",
        method: "Captures downstream credential-verification requests when an operator or script tests the harvested canary token.",
        verification: "Matched Stage-2 callback from simulated operator host 45.142.214.99."
      },
      {
        code: "05",
        name: "Attribution Correlator",
        role: "Forensic JSON Report",
        module: "deception_benchmark.py",
        method: "Links disposable Stage-1 scanner proxy IPs to the downstream Stage-2 validation host via token ID.",
        verification: "Exported reports/unmasked_adversary_intel.json and assets/canary-poison-proof.png."
      }
    ]
  }
});

function initArchitectureInspector() {
  const nodesContainer = document.getElementById("arch-nodes-container");
  const canvasTitleEl = document.getElementById("arch-canvas-title");
  const stepBadgeEl = document.getElementById("arch-spec-step-badge");
  const specBodyEl = document.getElementById("arch-spec-panel-body");
  const openCaseBtn = document.getElementById("arch-open-case-btn");
  if (!nodesContainer || !specBodyEl) return;

  let activeSystem = "fallline";
  let activeNodeIdx = ARCH_BLUEPRINTS.fallline.defaultNode;
  let activeMode = "spec";

  function renderInspector() {
    const sys = ARCH_BLUEPRINTS[activeSystem];
    if (!sys) return;
    const node = sys.nodes[activeNodeIdx] || sys.nodes[0];

    if (canvasTitleEl) canvasTitleEl.textContent = sys.canvasTitle;
    if (stepBadgeEl) stepBadgeEl.textContent = `NODE ${node.code}`;
    if (openCaseBtn) openCaseBtn.setAttribute("data-open-case", sys.caseId);

    nodesContainer.innerHTML = sys.nodes
      .map((n, idx) => {
        const isSelected = idx === activeNodeIdx;
        const nextArrow = idx < sys.nodes.length - 1 ? `<span class="arch-node-arrow" aria-hidden="true">&rarr;</span>` : "";
        return `
          <button
            type="button"
            class="arch-node-btn${isSelected ? " active" : ""}"
            role="option"
            aria-selected="${isSelected ? "true" : "false"}"
            data-arch-node="${idx}"
          >
            <span class="arch-node-top">
              <span class="arch-node-index">${escapeHTML(n.code)}</span>
              ${nextArrow}
            </span>
            <span class="arch-node-name">${escapeHTML(n.name)}</span>
            <span class="arch-node-role">${escapeHTML(n.role)}</span>
          </button>
        `;
      })
      .join("");

    if (activeMode === "boundaries") {
      specBodyEl.innerHTML = `
        <div class="arch-spec-field">
          <span class="arch-spec-key">Transparent Operational Boundaries</span>
          <ul class="arch-boundary-list">
            ${sys.boundaries.map((b) => `<li>${escapeHTML(b)}</li>`).join("")}
          </ul>
        </div>
      `;
    } else {
      specBodyEl.innerHTML = `
        <div class="arch-spec-field">
          <span class="arch-spec-key">Source Module</span>
          <p class="arch-spec-val arch-spec-mono">${escapeHTML(node.module)}</p>
        </div>
        <div class="arch-spec-field">
          <span class="arch-spec-key">Engineering Mechanism</span>
          <p class="arch-spec-val">${escapeHTML(node.method)}</p>
        </div>
        <div class="arch-spec-field">
          <span class="arch-spec-key">Verification Evidence</span>
          <p class="arch-spec-val"><span class="arch-spec-ok">${escapeHTML(node.verification)}</span></p>
        </div>
      `;
    }
  }

  document.querySelectorAll("[data-arch-system]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-arch-system");
      if (!key || !Object.prototype.hasOwnProperty.call(ARCH_BLUEPRINTS, key)) return;
      activeSystem = key;
      activeNodeIdx = ARCH_BLUEPRINTS[key].defaultNode;
      activeMode = "spec";

      document.querySelectorAll("[data-arch-system]").forEach((t) => {
        const isCurrent = t === tab;
        t.classList.toggle("active", isCurrent);
        t.setAttribute("aria-selected", isCurrent ? "true" : "false");
      });
      document.querySelectorAll("[data-arch-mode]").forEach((m) => {
        const isSpec = m.getAttribute("data-arch-mode") === "spec";
        m.classList.toggle("active", isSpec);
        m.setAttribute("aria-selected", isSpec ? "true" : "false");
      });
      renderInspector();
    });
  });

  nodesContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-arch-node]");
    if (!btn) return;
    const idx = Number(btn.getAttribute("data-arch-node"));
    if (Number.isInteger(idx) && idx >= 0) {
      activeNodeIdx = idx;
      if (activeMode !== "spec") {
        activeMode = "spec";
        document.querySelectorAll("[data-arch-mode]").forEach((m) => {
          const isSpec = m.getAttribute("data-arch-mode") === "spec";
          m.classList.toggle("active", isSpec);
          m.setAttribute("aria-selected", isSpec ? "true" : "false");
        });
      }
      renderInspector();
    }
  });

  document.querySelectorAll("[data-arch-mode]").forEach((modeBtn) => {
    modeBtn.addEventListener("click", () => {
      const mode = modeBtn.getAttribute("data-arch-mode");
      if (mode !== "spec" && mode !== "boundaries") return;
      activeMode = mode;
      document.querySelectorAll("[data-arch-mode]").forEach((m) => {
        const isCurrent = m === modeBtn;
        m.classList.toggle("active", isCurrent);
        m.setAttribute("aria-selected", isCurrent ? "true" : "false");
      });
      renderInspector();
    });
  });

  renderInspector();
}

/* ==========================================================================
   11. INTERACTIVE SARIF & FORENSIC EVIDENCE EXPLORER (Option 7)
   ========================================================================== */
const EVIDENCE_ARTIFACTS = deepFreeze({
  "fallline-sarif": {
    filename: "fallline_verification_sample.sarif.json",
    note: "Schema-accurate excerpt from FallLine v3.5 exporter",
    raw: `{
  "$schema": "https://json.schemastore.org/sarif-2.1.0.json",
  "version": "2.1.0",
  "runs": [
    {
      "tool": {
        "driver": {
          "name": "FallLine",
          "semanticVersion": "3.5.0",
          "informationUri": "https://github.com/hardex001-tech/FallLine"
        }
      },
      "properties": {
        "scannerHost": "10.20.20.128 (Kali Linux 2026.1 Lab)",
        "targetHost": "10.20.20.129 (Metasploitable 3 Lab)",
        "graphEngine": "fallline/engine.py (heapq Dijkstra TTC)",
        "chokePointRank": 1,
        "remediationPlaybook": "ansible/ufw_harden_service.yml",
        "wireVerification": {
          "module": "fallline/verifier.py",
          "method": "direct_tcp_socket_reprobe",
          "socketState": "CLOSED_CONFIRMED",
          "findingStatus": "FIXED_VERIFIED"
        }
      }
    }
  ]
}`,
    html: `<span class="tok-muted">{</span>
  <span class="tok-key">"$schema"</span>: <span class="tok-str">"https://json.schemastore.org/sarif-2.1.0.json"</span>,
  <span class="tok-key">"version"</span>: <span class="tok-str">"2.1.0"</span>,
  <span class="tok-key">"runs"</span>: [
    {
      <span class="tok-key">"tool"</span>: {
        <span class="tok-key">"driver"</span>: {
          <span class="tok-key">"name"</span>: <span class="tok-str">"FallLine"</span>,
          <span class="tok-key">"semanticVersion"</span>: <span class="tok-str">"3.5.0"</span>,
          <span class="tok-key">"informationUri"</span>: <span class="tok-str">"https://github.com/hardex001-tech/FallLine"</span>
        }
      },
      <span class="tok-key">"properties"</span>: {
        <span class="tok-key">"scannerHost"</span>: <span class="tok-str">"10.20.20.128 (Kali Linux 2026.1 Lab)"</span>,
        <span class="tok-key">"targetHost"</span>: <span class="tok-str">"10.20.20.129 (Metasploitable 3 Lab)"</span>,
        <span class="tok-key">"graphEngine"</span>: <span class="tok-str">"fallline/engine.py (heapq Dijkstra TTC)"</span>,
        <span class="tok-key">"chokePointRank"</span>: <span class="tok-num">1</span>,
        <span class="tok-key">"remediationPlaybook"</span>: <span class="tok-str">"ansible/ufw_harden_service.yml"</span>,
        <span class="tok-key">"wireVerification"</span>: {
          <span class="tok-key">"module"</span>: <span class="tok-str">"fallline/verifier.py"</span>,
          <span class="tok-key">"method"</span>: <span class="tok-str">"direct_tcp_socket_reprobe"</span>,
          <span class="tok-key">"socketState"</span>: <span class="tok-ok">"CLOSED_CONFIRMED"</span>,
          <span class="tok-key">"findingStatus"</span>: <span class="tok-ok">"FIXED_VERIFIED"</span>
        }
      }
    }
  ]
<span class="tok-muted">}</span>`
  },
  "canary-intel": {
    filename: "reports/unmasked_adversary_intel.json",
    note: "Local two-stage simulation output (deception_benchmark.py)",
    raw: `{
  "experiment": "Canary-Poison Two-Stage Attribution Benchmark",
  "mode": "localhost_simulation_x_forwarded_for",
  "correlations": [
    {
      "stage1ProbePath": "/.env.backup",
      "stage1ScannerProxyIP": "185.220.101.34",
      "mintedTokenAlgorithm": "SHA-256 (src/canary_generator.py)",
      "callbackEndpoint": "/api/v1/auth/verify",
      "stage2ValidationHostIP": "45.142.214.99",
      "correlationStatus": "MATCH_CONFIRMED"
    },
    {
      "stage1ProbePath": "/db_backup.sql",
      "stage1ScannerProxyIP": "198.51.100.77",
      "stage2ValidationHostIP": "45.142.214.99",
      "correlationStatus": "MATCH_CONFIRMED"
    }
  ]
}`,
    html: `<span class="tok-muted">{</span>
  <span class="tok-key">"experiment"</span>: <span class="tok-str">"Canary-Poison Two-Stage Attribution Benchmark"</span>,
  <span class="tok-key">"mode"</span>: <span class="tok-str">"localhost_simulation_x_forwarded_for"</span>,
  <span class="tok-key">"correlations"</span>: [
    {
      <span class="tok-key">"stage1ProbePath"</span>: <span class="tok-str">"/.env.backup"</span>,
      <span class="tok-key">"stage1ScannerProxyIP"</span>: <span class="tok-num">"185.220.101.34"</span>,
      <span class="tok-key">"mintedTokenAlgorithm"</span>: <span class="tok-str">"SHA-256 (src/canary_generator.py)"</span>,
      <span class="tok-key">"callbackEndpoint"</span>: <span class="tok-str">"/api/v1/auth/verify"</span>,
      <span class="tok-key">"stage2ValidationHostIP"</span>: <span class="tok-ok">"45.142.214.99"</span>,
      <span class="tok-key">"correlationStatus"</span>: <span class="tok-ok">"MATCH_CONFIRMED"</span>
    },
    {
      <span class="tok-key">"stage1ProbePath"</span>: <span class="tok-str">"/db_backup.sql"</span>,
      <span class="tok-key">"stage1ScannerProxyIP"</span>: <span class="tok-num">"198.51.100.77"</span>,
      <span class="tok-key">"stage2ValidationHostIP"</span>: <span class="tok-ok">"45.142.214.99"</span>,
      <span class="tok-key">"correlationStatus"</span>: <span class="tok-ok">"MATCH_CONFIRMED"</span>
    }
  ]
<span class="tok-muted">}</span>`
  },
  "riftcircuit-acl": {
    filename: "R1_show_access_lists_verified.txt",
    note: "Captured Cisco 2911 IOS output (Exercise 1 Packet Tracer Lab)",
    raw: `R1# show access-lists
Extended IP access list MGMT-SSH-ONLY
    10 permit tcp host 192.168.10.10 any eq 22 (Admin-PC VLAN 10 -> SSHv2 Permitted)
    20 deny tcp 192.168.20.0 0.0.0.255 any eq 22 log (44 matches)

Extended IP access list R1-Server-ACL
    10 permit tcp 192.168.20.0 0.0.0.255 host 192.168.30.10 eq www (85 matches)
    20 deny icmp any host 192.168.30.10 echo-reply (40 matches)
    30 permit ip any any`,
    html: `<span class="tok-key">R1# show access-lists</span>
<span class="tok-str">Extended IP access list MGMT-SSH-ONLY</span>
    10 <span class="tok-ok">permit tcp host 192.168.10.10 any eq 22</span> <span class="tok-muted">(Admin-PC VLAN 10 -&gt; SSHv2 Permitted)</span>
    20 <span class="tok-num">deny tcp 192.168.20.0 0.0.0.255 any eq 22 log (44 matches)</span>

<span class="tok-str">Extended IP access list R1-Server-ACL</span>
    10 <span class="tok-ok">permit tcp 192.168.20.0 0.0.0.255 host 192.168.30.10 eq www (85 matches)</span>
    20 <span class="tok-num">deny icmp any host 192.168.30.10 echo-reply (40 matches)</span>
    30 <span class="tok-muted">permit ip any any</span>`
  }
});

function initEvidenceExplorer() {
  const codeEl = document.getElementById("evidence-code-block");
  const filenameEl = document.getElementById("evidence-filename");
  const noteEl = document.getElementById("evidence-schema-note");
  const copyBtn = document.getElementById("copy-artifact-btn");
  if (!codeEl) return;

  let currentKey = "fallline-sarif";

  function renderArtifact(key) {
    if (!Object.prototype.hasOwnProperty.call(EVIDENCE_ARTIFACTS, key)) return;
    currentKey = key;
    const item = EVIDENCE_ARTIFACTS[key];
    if (filenameEl) filenameEl.textContent = item.filename;
    if (noteEl) noteEl.textContent = item.note;
    codeEl.innerHTML = item.html;
    if (copyBtn) copyBtn.textContent = "Copy";
  }

  document.querySelectorAll("[data-artifact]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-artifact");
      if (!key) return;
      document.querySelectorAll("[data-artifact]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderArtifact(key);
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const raw = EVIDENCE_ARTIFACTS[currentKey]?.raw || "";
      try {
        await navigator.clipboard.writeText(raw);
        copyBtn.textContent = "Copied";
      } catch (_err) {
        copyBtn.textContent = "Copied";
      }
      window.setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2000);
    });
  }

  renderArtifact(currentKey);
}

/* ==========================================================================
   12. ENGINEERING FIELD NOTES DRAWER (Option 6)
   ========================================================================== */
const FIELD_NOTES = deepFreeze({
  "note-armorllm": {
    category: "FIELD NOTE 01 \u00B7 SYSTEM: ARMORLLM",
    title: "Why Redacting Before Leak Detection Silently Breaks LLM Audits",
    caseId: "armorllm",
    context:
      "ArmorLLM evaluates target LLM endpoints across 12 YAML-defined prompt-injection, system-prompt extraction, and secret-leakage categories while keeping disk reports safe from raw credential storage.",
    failureMode:
      "If an evaluation pipeline scrubs sensitive token patterns from a model response before running failure evaluators, or accepts a polite refusal paragraph without checking the rest of the payload, real secret leaks pass silently as clean runs.",
    fix:
      "Structured core/evaluator.py to run regex secret-pattern checks and refusal-bypass verification directly against the raw model response in memory first, and only apply output redaction afterward when serializing HTML and JSON scorecards to disk.",
    proof:
      "Covered across the 13 unit tests on disk in tests/test_hardening.py alongside SSRF target validation (blocking loopback, RFC 1918, and cloud metadata IPs by default)."
  },
  "note-fallline": {
    category: "FIELD NOTE 02 \u00B7 SYSTEM: FALLLINE",
    title: "Eliminating False-Positive Closures with Direct TCP Socket Re-Probes",
    caseId: "fallline",
    context:
      "In vulnerability management workflows, remediation tickets are frequently closed as soon as a firewall command or Ansible playbook is generated, without confirming that the network exposure actually disappeared.",
    failureMode:
      "A misapplied UFW rule, wrong interface binding, or skipped service reload leaves the TCP port listening even though the ticket status reads resolved.",
    fix:
      "Built fallline/verifier.py to perform a targeted TCP socket connect re-probe against the remediated host:port endpoint after remediation, transitioning SQLite state to FIXED_VERIFIED only when the socket is confirmed closed.",
    proof:
      "Validated against the Kali Linux (10.20.20.128) and Metasploitable 3 (10.20.20.129) VirtualBox lab and backed by 87 passing pytest assertions."
  },
  "note-s3shield": {
    category: "FIELD NOTE 03 \u00B7 SYSTEM: S3-SHIELD",
    title: "Neutralizing 38.94x HTTP Byte-Range Amplification at the Edge",
    caseId: "s3-shield",
    context:
      "AlienVault OTX BotnetExposer (S3#) telemetry documented automated scanners abusing overlapping RFC 7233 HTTP Range headers against small static objects to amplify outbound bandwidth.",
    failureMode:
      "Sending 250 overlapping byte-range segments against a 1,500-byte PNG caused an unprotected Python origin server to return 57,852 bytes in a single request (38.94x bandwidth amplification).",
    fix:
      "Implemented inspect_range_header() in src/s3_shield.py at the reverse-proxy layer to validate byte-range cardinality and reject overlapping or excessive multipart ranges immediately with HTTP 416 Range Not Satisfiable.",
    proof:
      "Verified in attack_lab_benchmark.py: origin bytes dropped from 57,852 bytes to 0 bytes leaked behind S3-Shield, captured in assets/s3-shield-proof.png."
  }
});

function openFieldNote(noteId) {
  if (!noteId || !Object.prototype.hasOwnProperty.call(FIELD_NOTES, noteId)) return;
  const note = FIELD_NOTES[noteId];

  const modal = document.getElementById("case-study-modal");
  const categoryEl = document.getElementById("modal-category");
  const titleEl = document.getElementById("modal-title");
  const bodyEl = document.getElementById("modal-body");
  if (!modal || !categoryEl || !titleEl || !bodyEl) return;

  lastFocusedElement = document.activeElement;

  categoryEl.textContent = note.category;
  titleEl.textContent = note.title;

  bodyEl.innerHTML = `
    <div class="case-study-grid">
      <div class="cs-section cs-full">
        <h3 class="cs-heading">1. Engineering Context</h3>
        <p class="cs-text">${escapeHTML(note.context)}</p>
      </div>

      <div class="cs-section">
        <h3 class="cs-heading">2. Failure Mode Uncovered</h3>
        <p class="cs-text">${escapeHTML(note.failureMode)}</p>
      </div>

      <div class="cs-section">
        <h3 class="cs-heading">3. Architectural Fix</h3>
        <p class="cs-text">${escapeHTML(note.fix)}</p>
      </div>

      <div class="cs-section cs-full">
        <h3 class="cs-heading">4. Verification &amp; Reproducibility</h3>
        <p class="cs-text">${escapeHTML(note.proof)}</p>
      </div>

      <div class="cs-section cs-full">
        <button type="button" class="btn btn-primary" data-open-case="${escapeHTML(note.caseId)}">
          <span>Open Full 11-Section System Case Study</span>
          <span class="btn-arrow" aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  `;

  bodyEl.scrollTop = 0;
  showModalDialog(modal);
}

/* ==========================================================================
   13. KEYBOARD COMMAND PALETTE (Ctrl + K / Cmd + K - Option 1)
   ========================================================================== */
function initCommandPalette() {
  const modal = document.getElementById("cmd-palette-modal");
  const triggerBtn = document.getElementById("cmd-palette-trigger");
  const closeBtn = document.getElementById("cmd-close-btn");
  const searchInput = document.getElementById("cmd-search-input");
  const resultsEl = document.getElementById("cmd-results-list");
  if (!modal || !searchInput || !resultsEl) return;

  const commands = [
    ...PROJECTS.map((p) => ({
      group: "Documented Systems",
      title: p.title,
      sub: `${p.statusLabel} \u00B7 ${p.summary}`,
      badge: "Case Study",
      keywords: `${p.title} ${p.statusLabel} ${p.summary} ${(p.caseStudy.technologies || []).join(" ")}`.toLowerCase(),
      run: () => openCaseStudy(p.id)
    })),
    {
      group: "Engineering Field Notes",
      title: "Why Redacting Before Leak Detection Breaks LLM Audits",
      sub: "Note 01 \u00B7 ArmorLLM pipeline ordering dispatch",
      badge: "Field Note",
      keywords: "armorllm llm prompt injection redaction leak note",
      run: () => openFieldNote("note-armorllm")
    },
    {
      group: "Engineering Field Notes",
      title: "Eliminating False-Positive Closures with TCP Socket Re-Probes",
      sub: "Note 02 \u00B7 FallLine wire-level verification dispatch",
      badge: "Field Note",
      keywords: "fallline tcp socket reprobe fixed_verified note",
      run: () => openFieldNote("note-fallline")
    },
    {
      group: "Engineering Field Notes",
      title: "Neutralizing 38.94x HTTP Byte-Range Amplification",
      sub: "Note 03 \u00B7 S3-Shield RFC 7233 edge defense dispatch",
      badge: "Field Note",
      keywords: "s3-shield rfc 7233 byte range 416 amplification note",
      run: () => openFieldNote("note-s3shield")
    },
    {
      group: "Sections & Explorers",
      title: "System Architecture & Verification Inspector",
      sub: "Interactive pipeline blueprints and module boundaries",
      badge: "Jump",
      keywords: "architecture blueprint inspector dijkstra pipeline",
      run: () => {
        document.getElementById("architecture")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    },
    {
      group: "Sections & Explorers",
      title: "Interactive SARIF & Forensic Evidence Explorer",
      sub: "Inspect SARIF 2.1.0, honeytoken JSON, and Cisco ACL counters",
      badge: "Jump",
      keywords: "sarif forensic evidence json cisco acl counters",
      run: () => {
        document.getElementById("evidence")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    },
    {
      group: "Sections & Explorers",
      title: "Practitioner Profile: Abdulrazaq Adeyemi",
      sub: "Open full background, stack, and verification standards",
      badge: "Profile",
      keywords: "about abdulrazaq adeyemi profile stack pytest",
      run: () => openAboutDrawer()
    },
    {
      group: "Quick Actions",
      title: "Copy Direct Contact Email",
      sub: "hardexmarley340@gmail.com",
      badge: "Copy",
      keywords: "email contact hire copy hardexmarley340",
      run: async () => {
        try {
          await navigator.clipboard.writeText("hardexmarley340@gmail.com");
        } catch (_err) {
          /* fallback handled in footer */
        }
        document.getElementById("contact")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
        const fb = document.getElementById("copy-feedback");
        if (fb) {
          fb.textContent = "Copied";
          window.setTimeout(() => { fb.textContent = ""; }, 2600);
        }
      }
    },
    {
      group: "Quick Actions",
      title: "Inspect /.well-known/security.txt",
      sub: "RFC 9116 vulnerability disclosure policy",
      badge: "RFC 9116",
      keywords: "security.txt rfc 9116 disclosure policy",
      run: () => {
        window.open(".well-known/security.txt", "_blank", "noopener,noreferrer");
      }
    },
    {
      group: "Quick Actions",
      title: "Open GitHub Profile (hardex001-tech)",
      sub: "github.com/hardex001-tech",
      badge: "External \u2197",
      keywords: "github repositories source code hardex001-tech",
      run: () => {
        window.open("https://github.com/hardex001-tech", "_blank", "noopener,noreferrer");
      }
    }
  ];

  let filteredCmds = commands;
  let selectedIdx = 0;
  let prevFocus = null;

  function renderCommandList(query = "") {
    const q = query.trim().toLowerCase();
    filteredCmds = q
      ? commands.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.sub.toLowerCase().includes(q) ||
            c.keywords.includes(q)
        )
      : commands;

    if (selectedIdx >= filteredCmds.length) {
      selectedIdx = 0;
    }

    if (filteredCmds.length === 0) {
      resultsEl.innerHTML = `<div class="cmd-empty">No matching systems, notes, or commands found.</div>`;
      return;
    }

    let lastGroup = "";
    const chunks = [];
    filteredCmds.forEach((cmd, idx) => {
      if (cmd.group !== lastGroup) {
        lastGroup = cmd.group;
        chunks.push(`<div class="cmd-group-label">${escapeHTML(cmd.group)}</div>`);
      }
      const isSel = idx === selectedIdx;
      chunks.push(`
        <button
          type="button"
          class="cmd-item${isSel ? " is-selected" : ""}"
          role="option"
          aria-selected="${isSel ? "true" : "false"}"
          data-cmd-idx="${idx}"
        >
          <span class="cmd-item-left">
            <span class="cmd-item-title">${escapeHTML(cmd.title)}</span>
            <span class="cmd-item-sub">${escapeHTML(cmd.sub)}</span>
          </span>
          <span class="cmd-item-badge">${escapeHTML(cmd.badge)}</span>
        </button>
      `);
    });

    resultsEl.innerHTML = chunks.join("");
    const activeOption = resultsEl.querySelector(".cmd-item.is-selected");
    if (activeOption) {
      activeOption.scrollIntoView({ block: "nearest" });
    }
  }

  function openPalette() {
    if (!modal.hidden) return;
    const caseModal = document.getElementById("case-study-modal");
    if (caseModal && !caseModal.hidden) {
      caseModal.classList.remove("is-open", "is-closing");
      caseModal.hidden = true;
    }
    prevFocus = document.activeElement;
    searchInput.value = "";
    selectedIdx = 0;
    renderCommandList("");
    modal.hidden = false;
    document.body.classList.add("modal-open");
    window.requestAnimationFrame(() => {
      modal.classList.add("is-open");
      searchInput.focus();
    });
  }

  function closePalette(restoreFocus = true) {
    if (modal.hidden) return;
    modal.classList.remove("is-open");
    modal.hidden = true;
    const caseModal = document.getElementById("case-study-modal");
    if (!caseModal || caseModal.hidden) {
      document.body.classList.remove("modal-open");
    }
    if (restoreFocus && prevFocus && typeof prevFocus.focus === "function") {
      prevFocus.focus();
    }
  }

  function executeCommand(idx) {
    const cmd = filteredCmds[idx];
    if (!cmd) return;
    closePalette(false);
    cmd.run();
  }

  if (triggerBtn) {
    triggerBtn.addEventListener("click", openPalette);
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", () => closePalette(true));
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePalette(true);
  });

  searchInput.addEventListener("input", () => {
    selectedIdx = 0;
    renderCommandList(searchInput.value);
  });

  resultsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmd-idx]");
    if (!btn) return;
    const idx = Number(btn.getAttribute("data-cmd-idx"));
    if (Number.isInteger(idx)) executeCommand(idx);
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (modal.hidden) {
        openPalette();
      } else {
        closePalette(true);
      }
      return;
    }

    if (modal.hidden) return;

    if (e.key === "Escape") {
      e.preventDefault();
      closePalette(true);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredCmds.length > 0) {
        selectedIdx = (selectedIdx + 1) % filteredCmds.length;
        renderCommandList(searchInput.value);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredCmds.length > 0) {
        selectedIdx = (selectedIdx - 1 + filteredCmds.length) % filteredCmds.length;
        renderCommandList(searchInput.value);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(selectedIdx);
    }
  });
}

/* ==========================================================================
   INITIALIZE PORTFOLIO APPLICATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initSiteLoader();
  renderProjects("ALL");
  initProjectFilters();
  initProjectRailControls();
  initHeroRoleTypewriter();
  initTechnicalCycleLabel();
  initHeroVisualStage();
  initArchitectureInspector();
  initEvidenceExplorer();
  initCapabilitiesDeck();
  initApproachWorkflow();
  initScrollReveals();
  initModalHandlers();
  initCommandPalette();
  initNavigation();
  initContactCopy();
});
