export function tagsFor(op) {
  const text = (op.modalities || []).join(" ").toLowerCase();
  const tags = [];
  if (op.sportsStatus === "active") {
    tags.push("paris-sportifs");
    tags.push("sport");
  }
  if (op.turfStatus === "active") {
    tags.push("paris-hippiques");
    tags.push("turf");
  }
  if (op.pokerStatus === "active") {
    tags.push("poker");
  }
  if (text.includes("streaming") || text.includes("video") || text.includes("tv")) {
    tags.push("streaming");
  }
  if (text.includes("cash out") || text.includes("cashout")) {
    tags.push("cashout");
  }
  if (text.includes("grilles")) {
    tags.push("grilles");
  }
  if ([op.sportsStatus, op.turfStatus, op.pokerStatus].includes("suspended")) {
    tags.push("suspendu");
  }
  return tags;
}

export function licenseKey(op) {
  const licenses = [op.sportsLicense, op.turfLicense, op.pokerLicense].filter(Boolean);
  if (!licenses.length) return 9999;
  const numbers = licenses.map((lic) => {
    const match = String(lic).match(/^(\d+)/);
    return match ? parseInt(match[1], 10) : 9999;
  });
  return Math.min(...numbers);
}

export function byLicense(a, b) {
  const diff = licenseKey(a) - licenseKey(b);
  if (diff !== 0) return diff;
  return a.brand.localeCompare(b.brand, "fr");
}

export function outboundUrl(op) {
  return String(op.affiliateUrl || op.officialUrl || "").trim();
}

export function canLink(op) {
  if (!outboundUrl(op)) return false;
  return [op.sportsStatus, op.turfStatus, op.pokerStatus].some((status) => status === "active");
}

export function availableOnMobile(op) {
  return op.isMobile !== false;
}

export function hostOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

export function licenseNo(value) {
  return value ? `n° ${value}` : "—";
}

export function pill(status) {
  if (status === "active") return '<span class="pill ok">agréé ANJ</span>';
  if (status === "suspended") return '<span class="pill stop">suspendu</span>';
  return "—";
}

export function licenseCell(number, status) {
  if (!number || status === "none") return "—";
  return `<span class="mono">${licenseNo(number)}</span> ${pill(status)}`;
}
