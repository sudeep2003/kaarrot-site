// Demo backend for the landing-page mockup: stands in for the Tauri bridge so the
// real, unmodified Kaarrot GUI build renders in a plain browser with sample data.
;(() => {
  const now = Date.now()
  const iso = (msAgo) => new Date(now - msAgo).toISOString()
  const DAY = 86400000
  const root = "C:\\Users\\dev\\Sites"
  localStorage.setItem("kaarrot.setupWizardOffered", "1")

  // ── state ────────────────────────────────────────────────
  const svc = (name, display_name, port, version, memory_mb, running = true) => ({
    name, display_name, running, port, pid: running ? 4000 + port % 1000 : null,
    memory_mb: running ? memory_mb : null, uptime_secs: running ? 7380 : null, version, conflict: false,
  })
  // Order and ports match the daemon's status_all and each service's DEFAULT_PORT.
  const services = [
    svc("apache", "Apache", 80, "2.4.71", 38),
    svc("nginx", "Nginx", 8080, "1.28.3", 12),
    svc("mysql", "MySQL", 3306, "8.4.11", 412),
    svc("mariadb", "MariaDB", 3307, "11.8.9", 0, false),
    svc("postgres", "PostgreSQL", 5432, "18.6", 0, false),
    svc("php", "PHP", 9000, "8.4.26", 64),
    svc("redis", "Redis", 6379, "8.10.2", 9),
    { ...svc("mailpit", "Mailpit", 1025, "1.27", 0), pid: null, memory_mb: null }, // daemon reports no pid for mailpit
  ]
  const project = (id, name, app_type, php, db, ssl, nodeV, daysAgo, extra = []) => ({
    id, name, domain: `${name}.test`, php_version: php, root_path: `${root}\\${name}`,
    ssl_enabled: ssl, public_dir: app_type === "laravel" || app_type === "symfony" ? "public" : null,
    app_type, created_database: db, created_database_engine: db ? "mysql" : null, setup_options: null,
    install_status: "ready", extra_domains: extra, node_version: nodeV,
    created_at: iso(daysAgo * DAY), updated_at: iso(daysAgo * DAY / 2),
  })
  let projects = [
    project("p1", "shop", "laravel", "8.4", "shop", true, "22", 21, ["admin.shop.test"]),
    project("p2", "blog", "wordpress", "8.3", "blog", true, null, 14),
    project("p3", "api", "laravel", "8.5", "api", true, "24", 9),
    project("p4", "portfolio", "blank", "8.4", null, false, null, 6),
    project("p5", "crm", "symfony", "8.4", "crm", true, null, 3),
  ]
  const installedBinaries = [
    ["apache", "2.4.71"], ["nginx", "1.28.3"], ["mysql", "8.4.11"], ["mariadb", "11.8.9"],
    ["postgres", "18.6"], ["php-8.5", "8.5.11"], ["php-8.4", "8.4.26"], ["php-8.3", "8.3.35"],
    ["node-24", "24.21.0"], ["node-22", "22.23.3"], ["redis", "8.10.2"], ["phpmyadmin", "5.2.3"],
    ["cloudflared", "2026.10.1"], ["bun", "1.4.2"],
  ].map(([name, version]) => ({
    name, version, install_path: `C:\\Users\\dev\\AppData\\Local\\Kaarrot\\bin\\${name}`, installed_at: iso(30 * DAY),
  }))
  const available = [
    ["apache", "2.4.71"], ["mysql", "8.4.11"], ["mariadb", "11.8.9"], ["postgres", "18.6"],
    ["php-8.5", "8.5.11"], ["php-8.4", "8.4.26"], ["php-8.3", "8.3.35"], ["php-8.2", "8.2.34"],
    ["node-24", "24.21.0"], ["node-22", "22.23.3"], ["bun", "1.4.2"], ["redis", "8.10.2"],
    ["nginx", "1.28.3"], ["cloudflared", "2026.10.1"], ["ngrok", "3.39.11"], ["phpmyadmin", "5.2.3"],
  ].map(([name, version]) => ({ name, version }))
  let activePhp = "8.4"
  const phpVersions = () => ["8.5.11", "8.4.26", "8.3.35"].map((v) => ({
    version: v, binary_path: `C:\\Users\\dev\\AppData\\Local\\Kaarrot\\bin\\php-${v.slice(0, 3)}\\php.exe`,
    is_active: v.startsWith(activePhp), installed_at: iso(30 * DAY),
  }))
  let activeNode = "22"
  const nodeVersions = () => ["24.21.0", "22.23.3"].map((v) => ({
    version: v, binary_path: `C:\\Users\\dev\\AppData\\Local\\Kaarrot\\bin\\node-${v.split(".")[0]}\\node.exe`,
    is_active: v.startsWith(activeNode), installed_at: iso(30 * DAY),
  }))
  const extNames = [
    ["bcmath", 1], ["curl", 1], ["fileinfo", 1], ["gd", 1], ["intl", 1], ["mbstring", 1], ["opcache", 1, 1],
    ["openssl", 1], ["pdo_mysql", 1], ["pdo_pgsql", 0], ["pdo_sqlite", 1], ["redis", 1], ["sodium", 1],
    ["xdebug", 0, 1], ["xsl", 0], ["zip", 1], ["imagick", 0], ["soap", 0], ["sockets", 0], ["ldap", 0],
  ]
  const extensions = extNames.map(([name, on, zend]) => ({
    name, zend: !!zend, enabled: !!on, loaded: !!on, locked: name === "openssl" ? "Required by Composer" : null,
  }))
  let xdebug = false
  const databases = { mysql: ["shop", "blog", "api", "crm", "analytics"], mariadb: ["legacy"], postgres: ["events"] }
  const certs = projects.filter((p) => p.ssl_enabled).map((p, i) => ({
    name: p.name, host: p.domain, state: i === 3 ? "expiring" : "valid",
    expiry: iso(i === 3 ? -12 * DAY : -(380 + i * 40) * DAY).slice(0, 10),
  }))
  const mail = [
    ["Welcome to Shop, Ada!", "Shop <hello@shop.test>", "ada@example.com", 4, "Thanks for creating an account. Confirm your email to get started."],
    ["Your order #10482 has shipped", "Shop <orders@shop.test>", "ada@example.com", 26, "Good news — your order is on its way. Track it any time from your account."],
    ["Reset your password", "CRM <no-reply@crm.test>", "grace@example.com", 95, "We received a request to reset the password for your account."],
    ["[Blog] New comment on \"Hello world\"", "WordPress <wordpress@blog.test>", "admin@blog.test", 240, "A new comment is waiting for approval."],
    ["Invoice INV-2026-0091", "Billing <billing@api.test>", "finance@example.com", 720, "Please find your invoice attached. Payment is due in 14 days."],
  ].map(([Subject, from, to, minsAgo, Snippet], i) => {
    const m = from.match(/^(.*) <(.*)>$/)
    return {
      ID: `m${i + 1}`, From: { Name: m[1], Address: m[2] }, To: [{ Name: "", Address: to }],
      Subject, Created: iso(minsAgo * 60000), Snippet,
    }
  })
  const workers = {
    p1: [
      { kind: "queue", enabled: true, state: "running", command: "php artisan queue:work", restarts: 0 },
      { kind: "schedule", enabled: true, state: "running", command: "php artisan schedule:work", restarts: 0 },
      { kind: "horizon", enabled: false, state: "stopped", command: "php artisan horizon", restarts: 0 },
    ],
  }
  const workerList = (pid) => (workers[pid] ?? [
    { kind: "queue", enabled: false, state: "stopped", command: "php artisan queue:work", restarts: 0 },
    { kind: "schedule", enabled: false, state: "stopped", command: "php artisan schedule:work", restarts: 0 },
  ]).map((w) => ({
    project_id: pid, extra_args: "", pid: w.state === "running" ? 7120 : null,
    uptime_secs: w.state === "running" ? 5400 : null, last_error: null, blocked: null, ...w,
  }))
  const diagnosis = [
    ["daemon", "ok", "Background service is running", "kaarrotd 0.1.0 answered in 2 ms.", null],
    ["ports", "ok", "Ports 80 and 443 are free for Apache", "No other program is listening on them.", null],
    ["hosts", "ok", "Every site resolves to 127.0.0.1", "5 sites checked in the hosts file.", null],
    ["ca", "ok", "Local certificate authority is trusted", "HTTPS works without browser warnings.", null],
    ["php", "ok", "PHP 8.4.26 is healthy", "php-cgi pool: 4 workers ready.", null],
    ["cert-expiry", "warn", "Certificate for crm.test expires in 12 days", "It will be renewed automatically, or renew it now.", "kaarrot site secure crm"],
    ["postgres", "ok", "PostgreSQL is installed but stopped", "Start it from Services when a project needs it.", null],
  ].map(([code, severity, title, detail, remedy]) => ({ code, severity, title, detail, remedy }))
  let tunnels = []
  let settings = { backup_folder: "C:\\Users\\dev\\Backups\\Kaarrot", backup_keep: "7", tld: "test", theme: "dark" }
  const dumpsInfo = { enabled: true, listening: true, endpoint: "127.0.0.1:9912", script_path: "C:\\Users\\dev\\AppData\\Local\\Kaarrot\\dumps\\prepend.php", php_running: true }

  const dumpRows = [
    ["r1", "shop.test", 9000, "dump", { file: "app\\Http\\Controllers\\CheckoutController.php", line: 42, values: [{ type: "array", value: { cart_id: 10482, items: 3, total: "149.00", currency: "USD", coupon: "FRESH10" } }] }],
    ["r1", "shop.test", 8990, "log", { level: "deprecated", message: "Creation of dynamic property App\\Models\\Order::$legacy_ref is deprecated", file: "app\\Models\\Order.php", line: 88 }],
    ["r1", "shop.test", 8980, "request", { method: "POST", uri: "/checkout", status: 302, duration_ms: 84.6, memory_peak_kb: 18432 }],
    ["r2", "api.test", 4000, "dump", { file: "app\\Services\\Inventory.php", line: 17, values: [{ type: "string", value: "sku=KR-2041 reserved" }, { type: "int", value: 12 }] }],
    ["r2", "api.test", 3990, "request", { method: "GET", uri: "/api/v1/products?page=2", status: 200, duration_ms: 12.3, memory_peak_kb: 6144 }],
  ]
  const dumps = dumpRows.map(([request_id, site, msAgo, category, payload], i) => ({ id: i + 1, category, ts_ms: now - msAgo, site, request_id, payload }))
  const dumpCounts = { dump: 2, log: 1, request: 2 }

  // ── events ───────────────────────────────────────────────
  const callbacks = new Map()
  const listeners = new Map() // event -> Set(callbackId)
  let nextCb = 1
  const emit = (event, payload) => {
    for (const id of listeners.get(event) ?? []) callbacks.get(id)?.({ event, id, payload })
  }
  const logLines = [
    ["apache", "info", 'GET /checkout 200 — shop.test (42 ms)'],
    ["php", "info", "php-cgi worker 3 served /api/orders in 18 ms"],
    ["apache", "info", 'POST /livewire/update 200 — shop.test (61 ms)'],
    ["mysql", "notice", "Aborted connection 214 to db: 'shop' (Got timeout reading communication packets)"],
    ["redis", "info", "DB saved on disk"],
    ["apache", "info", "GET /wp-admin/ 302 — blog.test (12 ms)"],
    ["mailpit", "info", "[smtpd] message received from hello@shop.test"],
    ["php", "warn", "PHP Deprecated: Creation of dynamic property in crm/src/Legacy.php on line 88"],
    ["apache", "info", "GET /api/v1/products 200 — api.test (9 ms)"],
  ]
  let logIdx = 0
  setInterval(() => {
    const m = services.filter((s) => s.running)
    for (const s of m) s.uptime_secs += 2
    emit("system:metrics", { cpu: 7 + Math.random() * 9, ram_used_mb: 9400 + Math.random() * 300, ram_total_mb: 32768, disk: 61, uptime_secs: 7380 })
    const [service, level, message] = logLines[logIdx++ % logLines.length]
    emit("service:log", { service, level, message, timestamp: new Date().toISOString() })
  }, 2000)

  // ── commands ─────────────────────────────────────────────
  const findSvc = (name) => services.find((s) => s.name === name)
  const setRunning = (s, on) => {
    Object.assign(s, on
      ? { running: true, pid: 4000 + (s.port % 1000), memory_mb: s.memory_mb || 48, uptime_secs: 1 }
      : { running: false, pid: null, memory_mb: null, uptime_secs: null })
    emit(on ? "service:started" : "service:stopped", { name: s.name })
    return s
  }
  const handlers = {
    version: () => "0.1.0",
    daemon_link: () => ({ state: "connected", daemon_version: "0.1.0", same_version: true, same_build: true }),
    daemon_reconnect: () => null,
    daemon_restart: () => null,
    cached_update_status: () => ({ current: "0.1.0", latest_stable: "0.1.0", latest_edge: null, channel: "stable", available: false, target: null, ahead_of_stable: false, source: "cached", checked_at_epoch: Math.floor(now / 1000) - 3600, blocked_reason: null }),
    check_update: () => handlers.cached_update_status(),
    get_status: () => services,
    start_service: ({ name }) => setRunning(findSvc(name), true),
    stop_service: ({ name }) => setRunning(findSvc(name), false),
    restart_service: ({ name }) => setRunning(findSvc(name), true),
    start_all: () => ({ statuses: services.map((s) => setRunning(s, true)), errors: [] }),
    stop_all: () => ({ statuses: services.map((s) => setRunning(s, false)), errors: [] }),
    get_projects: () => projects,
    create_project: ({ input }) => {
      const p = project(`p${projects.length + 1}`, input.name ?? "new-app", input.app_type ?? "laravel", input.php_version ?? activePhp, null, !!input.ssl_enabled, null, 0)
      projects = [...projects, p]
      emit("project:created", p)
      return p
    },
    update_project: ({ input }) => {
      const p = projects.find((x) => x.id === input.id)
      Object.assign(p, input)
      emit("project:updated", p)
      return p
    },
    delete_project: ({ id }) => { projects = projects.filter((p) => p.id !== id); emit("project:deleted", { id }); return null },
    check_project_php: ({ phpVersion }) => ({ php_version: phpVersion, compatible: true, declared: "^8.2", resolved_min: "8.2", warning: null }),
    detect_project_node: () => ({ file: ".nvmrc", requested: "22", matched: "22.23.3", node_version: "22" }),
    list_wordpress_login_capable: () => ["p2"],
    wordpress_login_url: () => "https://blog.test/wp-admin/",
    list_workers: ({ projectId }) => workerList(projectId),
    set_worker_enabled: ({ projectId }) => workerList(projectId),
    set_worker_args: ({ projectId, kind }) => workerList(projectId).find((w) => w.kind === kind),
    start_worker: ({ projectId, kind }) => workerList(projectId).find((w) => w.kind === kind),
    stop_worker: ({ projectId, kind }) => workerList(projectId).find((w) => w.kind === kind),
    restart_worker: ({ projectId, kind }) => workerList(projectId).find((w) => w.kind === kind),
    tail_worker_log: () => [
      { service: "queue", level: "info", message: "Processing: App\\Jobs\\SendOrderConfirmation", timestamp: iso(60000) },
      { service: "queue", level: "info", message: "Processed:  App\\Jobs\\SendOrderConfirmation (84ms)", timestamp: iso(59000) },
    ],
    get_setting: ({ key }) => settings[key] ?? null,
    set_setting: ({ key, value }) => { settings[key] = value; return null },
    read_service_config: ({ service }) => `# ${service} configuration managed by Kaarrot\n`,
    write_service_config: () => null,
    get_binaries: () => installedBinaries,
    list_available_binaries: () => available,
    install_binary: ({ name }) => ({ name, version: available.find((b) => b.name === name)?.version ?? "", install_path: "", installed_at: iso(0) }),
    remove_binary: ({ name }) => installedBinaries.find((b) => b.name === name),
    get_php_versions: phpVersions,
    switch_php: ({ version, projectId }) => {
      if (projectId) projects.find((p) => p.id === projectId).php_version = version
      else activePhp = version
      emit("php:switched", { version, project_id: projectId ?? null })
      return null
    },
    list_php_extensions: () => extensions,
    set_php_extension: ({ name, enabled }) => { const e = extensions.find((x) => x.name === name); e.enabled = e.loaded = enabled; return extensions },
    get_xdebug: () => xdebug,
    set_xdebug: ({ enabled }) => { xdebug = enabled; return null },
    node_list: nodeVersions,
    node_use: ({ version }) => { activeNode = version.split(".")[0]; return null },
    get_watcher: () => ({ enabled: true, dir: root, auto_ssl: true }),
    set_watcher: () => null,
    get_system_metrics: () => ({ cpu: 11.4, ram_used_mb: 9520, ram_total_mb: 32768, disk: 61, uptime_secs: 7380 }),
    list_certs: () => certs,
    get_cert_details: ({ host }) => ({ issuer: "Kaarrot Local CA", subject: `CN=${host}`, valid_from: iso(20 * DAY), valid_to: certs.find((c) => c.host === host)?.expiry ?? iso(-380 * DAY), serial: "4F:1A:9C:22:7E:03:B8:61", fingerprint: "A3:5C:0E:91:7B:44:D2:18:6F:C0:2A:9E:51:3D:B7:08:E4:72:19:6A:C3:8F:50:2B:D1:0E:74:A6:93:5F:28:C1" }),
    get_root_ca_trusted: () => true,
    trust_root_ca: () => null,
    renew_cert: ({ domain }) => certs.find((c) => c.host === domain),
    db_list: ({ engine }) => databases[engine ?? "mysql"] ?? [],
    db_create: ({ name, engine }) => { (databases[engine ?? "mysql"] ??= []).push(name); emit("database:created", { name, engine }); return null },
    db_drop: ({ name, engine }) => { const l = databases[engine ?? "mysql"]; l.splice(l.indexOf(name), 1); emit("database:dropped", { name, engine }); return null },
    db_backup_now: () => `${settings.backup_folder}\\shop-${new Date().toISOString().slice(0, 10)}.sql.gz`,
    list_external_clients: () => [
      { name: "heidisql", display_name: "HeidiSQL", installed: true, install_path: "C:\\Program Files\\HeidiSQL\\heidisql.exe" },
      { name: "dbeaver", display_name: "DBeaver", installed: false, install_path: null },
      { name: "tableplus", display_name: "TablePlus", installed: false, install_path: null },
    ],
    launch_external_client: () => null,
    open_external_client_download: () => null,
    open_url: () => null,
    get_log_dir: () => "C:\\Users\\dev\\AppData\\Local\\Kaarrot\\logs",
    mailpit_messages: () => ({ messages: mail, total: mail.length }),
    mailpit_message: ({ id }) => {
      const m = mail.find((x) => x.ID === id)
      return {
        HTML: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:24px auto;color:#222"><h2 style="color:#e8632a">${m.Subject}</h2><p>Hi there,</p><p>${m.Snippet}</p><p><a href="#" style="display:inline-block;background:#e8632a;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">Open in browser</a></p><p style="color:#888;font-size:12px">Sent from a local site — captured by Kaarrot, never delivered.</p></div>`,
        Text: m.Snippet,
        Attachments: id === "m5" ? [{ FileName: "INV-2026-0091.pdf", ContentType: "application/pdf", Size: 48213 }] : [],
      }
    },
    mailpit_message_raw: ({ id }) => `Subject: ${mail.find((x) => x.ID === id)?.Subject}\r\n\r\n`,
    mailpit_delete: () => null,
    mailpit_clear_all: () => null,
    doctor: () => diagnosis,
    install_binary_job: () => ({ job_id: "j1" }),
    reinstall_binary_job: () => ({ job_id: "j1" }),
    install_php_job: () => ({ job_id: "j1" }),
    set_xdebug_job: ({ enabled }) => { xdebug = enabled; return { job_id: "j1" } },
    job_status: ({ jobId }) => ({ job_id: jobId, state: "succeeded", phase: "done", log: ["Downloading…", "Verifying signature…", "Done."], next_cursor: 3, error: null }),
    job_cancel: () => null,
    list_dumps: ({ sinceId }) => sinceId ? { events: [], removed_ids: [], counts: dumpCounts, latest_id: dumps.length, min_live_id: 1 }
      : { events: dumps, removed_ids: [], counts: dumpCounts, latest_id: dumps.length, min_live_id: 1 },
    clear_dumps: () => null,
    dumps_status: () => dumpsInfo,
    set_dump_capture: ({ enabled }) => ({ ...dumpsInfo, enabled }),
    list_tunnels: () => ({ tunnels, cloudflared_installed: true, ngrok_installed: false, ngrok_token_saved: false }),
    start_tunnel: ({ projectId, provider }) => {
      const p = projects.find((x) => x.id === projectId)
      const t = { project_id: projectId, domain: p.domain, provider, url: `https://${p.name}-quiet-river-4821.trycloudflare.com`, running: true, pid: 9312, started_at: iso(0) }
      tunnels = [...tunnels.filter((x) => x.project_id !== projectId), t]
      emit("tunnel:started", t)
      return t
    },
    stop_tunnel: ({ projectId }) => { tunnels = tunnels.filter((x) => x.project_id !== projectId); emit("tunnel:stopped", { project_id: projectId }); return null },
    set_ngrok_token: () => handlers.list_tunnels(),
    quit_app: () => null,
    quit_and_stop_app: () => null,
    // plugins
    "plugin:event|listen": ({ event, handler }) => {
      if (!listeners.has(event)) listeners.set(event, new Set())
      listeners.get(event).add(handler)
      return handler
    },
    "plugin:event|unlisten": ({ event, eventId }) => { listeners.get(event)?.delete(eventId); return null },
    "plugin:event|emit": () => null,
    "plugin:autostart|is_enabled": () => false,
    "plugin:notification|is_permission_granted": () => true,
    "plugin:updater|check": () => null,
  }

  window.__TAURI_INTERNALS__ = {
    metadata: { currentWindow: { label: "main" }, currentWebview: { windowLabel: "main", label: "main" } },
    plugins: { path: { sep: "\\", delimiter: ";" } },
    transformCallback(cb, once) {
      const id = nextCb++
      callbacks.set(id, (p) => { if (once) callbacks.delete(id); cb?.(p) })
      return id
    },
    unregisterCallback(id) { callbacks.delete(id) },
    runCallback(id, data) { callbacks.get(id)?.(data) },
    callbacks,
    convertFileSrc: (p) => p,
    async invoke(cmd, args = {}) {
      const h = handlers[cmd]
      if (h) return structuredClone(h(args))
      if (cmd.startsWith("plugin:")) return null
      console.warn("[demo-backend] unhandled command", cmd, args)
      return null
    },
  }
  window.__TAURI_EVENT_PLUGIN_INTERNALS__ = {
    unregisterListener(event, id) { listeners.get(event)?.delete(id) },
  }
})()
