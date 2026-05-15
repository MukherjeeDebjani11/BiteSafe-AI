import { useState, useEffect, useRef } from "react";

function useLeaflet(onReady) {
  useEffect(() => {
    if (window.L) { onReady(window.L); return; }
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css";
    document.head.appendChild(css);
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js";
    script.onload = () => onReady(window.L);
    document.head.appendChild(script);
  }, []);
}

const MOCK_INCIDENTS = [
  { _id: "1", lat: 28.9931, lng: 77.0151, location: "Sector 14, Sonipat", severity: "high",   status: "reported", date: "2025-05-06", victimAge: 24 },
  { _id: "2", lat: 28.9845, lng: 77.0223, location: "Model Town, Sonipat", severity: "medium", status: "resolved", date: "2025-05-05", victimAge: 12 },
  { _id: "3", lat: 29.0012, lng: 77.0089, location: "Atlas Road, Sonipat", severity: "low",    status: "reported", date: "2025-05-04", victimAge: 35 },
  { _id: "4", lat: 28.9900, lng: 77.0300, location: "Subhash Chowk",       severity: "high",   status: "verified", date: "2025-05-03", victimAge: 8  },
  { _id: "5", lat: 28.9760, lng: 77.0180, location: "Murthal Road",        severity: "medium", status: "reported", date: "2025-05-02", victimAge: 41 },
];

const MOCK_HOSPITALS = [
  { name: "BPS Government Medical College", lat: 29.0050, lng: 76.9950, beds: 500 },
  { name: "Civil Hospital Sonipat",          lat: 28.9950, lng: 77.0200, beds: 200 },
  { name: "Kalpana Chawla Govt Hospital",    lat: 29.0100, lng: 77.0100, beds: 300 },
];

const SEVERITY_COLOR = { high: "#ef4444", medium: "#f97316", low: "#22c55e" };
const STATUS_BADGE   = { reported: "#6366f1", verified: "#0ea5e9", resolved: "#10b981" };

export default function IncidentMap() {
  const mapRef     = useRef(null);
  const leafletMap = useRef(null);
  const markersRef = useRef([]);
  const [incidents, setIncidents] = useState(MOCK_INCIDENTS);
  const [selected,  setSelected]  = useState(null);
  const [filter,    setFilter]    = useState("all");
  const [mapReady,  setMapReady]  = useState(false);
  const [locating,  setLocating]  = useState(false);
  const [stats,     setStats]     = useState({ total: 0, high: 0, resolved: 0 });


  useEffect(() => {
    setStats({
      total:    incidents.length,
      high:     incidents.filter(i => i.severity === "high").length,
      resolved: incidents.filter(i => i.status === "resolved").length,
    });
  }, [incidents]);

  useEffect(() => {
    fetch("http://localhost:5000/api/incidents")
      .then(r => r.json())
      .then(data => {
        const withCoords = data.filter(i => i.lat && i.lng)
        const mapped = withCoords.map(i => ({
          ...i,
          severity: i.severity === "severe" ? "high"
                  : i.severity === "moderate" ? "medium"
                  : "low"
        }))
        setIncidents(mapped.length > 0 ? mapped : MOCK_INCIDENTS)
      })
      .catch(() => setIncidents(MOCK_INCIDENTS))
  }, []);
  useLeaflet((L) => {
    if (leafletMap.current || !mapRef.current) return;
    const map = L.map(mapRef.current, { zoomControl: false }).setView([28.993, 77.018], 13);
    leafletMap.current = map;
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);
    L.control.zoom({ position: "bottomright" }).addTo(map);
    setMapReady(true);
  });

  useEffect(() => {
    const L = window.L;
    if (!L || !leafletMap.current) return;
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];
    const visible = filter === "all" ? incidents : incidents.filter(i => i.severity === filter);
    visible.forEach(inc => {
      const color = SEVERITY_COLOR[inc.severity];
      const icon = L.divIcon({
        className: "",
        html: `<div style="width:22px;height:22px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,.4);cursor:pointer;"></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      });
      const marker = L.marker([inc.lat, inc.lng], { icon }).addTo(leafletMap.current);
      marker.on("click", () => setSelected(inc));
      markersRef.current.push(marker);
    });
    MOCK_HOSPITALS.forEach(h => {
      const icon = L.divIcon({
        className: "",
        html: `<div style="background:#0ea5e9;color:white;font-size:11px;font-weight:700;padding:3px 6px;border-radius:6px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.3);border:2px solid white;">🏥 ${h.name.split(" ")[0]}</div>`,
        iconAnchor: [0, 12],
      });
      const m = L.marker([h.lat, h.lng], { icon }).addTo(leafletMap.current);
      m.bindPopup(`<b>${h.name}</b><br>${h.beds} beds`);
      markersRef.current.push(m);
    });
  }, [incidents, filter, mapReady]);


  const locateMe = () => {
    setLocating(true);
    navigator.geolocation.getCurrentPosition((pos) => {
      const lat=pos.coords.latitude;
      const lng=pos.coords.longitude;
      setFormData({
        ...FormData,
        lat:lat,
        lng:lng,
        location:`${lat.toFixed(4)},${lng.toFixed(4)}`,
      });
      

      if (leafletMap.current && window.L) {
        const L = window.L;
        const icon = L.divIcon({
          className: "",
          html: `<div style="width:16px;height:16px;border-radius:50%;background:#6366f1;border:3px solid white;box-shadow:0 0 0 6px rgba(99,102,241,.25);"></div>`,
          iconSize: [16, 16], iconAnchor: [8, 8],
        });
        L.marker([lat, lng], { icon }).addTo(leafletMap.current).bindPopup("📍 You are here").openPopup();
        leafletMap.current.setView([lat, lng], 14);
      }
      setLocating(false);
    }, () => setLocating(false));
  };

  const filters = [
    { key: "all",    label: "All Incidents",  color: "#94a3b8" },
    { key: "high",   label: "High Severity",  color: "#ef4444" },
    { key: "medium", label: "Medium",          color: "#f97316" },
    { key: "low",    label: "Low Severity",   color: "#22c55e" },
  ];

  return (
    <div style={{ fontFamily: "'Outfit','Segoe UI',sans-serif", background: "#0b0f1a", minHeight: "100vh", color: "#e2e8f0" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes pulse { 0%{box-shadow:0 0 0 0 rgba(239,68,68,.5)} 70%{box-shadow:0 0 0 10px rgba(239,68,68,0)} 100%{box-shadow:0 0 0 0 rgba(239,68,68,0)} }
        .leaflet-container { background: #1e293b !important; }
      `}</style>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg,#1e1b4b,#0f172a)", padding: "20px 28px 16px", borderBottom: "1px solid rgba(99,102,241,.25)" }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0, background: "linear-gradient(90deg,#a78bfa,#60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          🐾 RabiesAlert — Live Incident Map
        </h1>
        <p style={{ fontSize: 13, color: "#94a3b8", margin: "4px 0 0" }}>Real-time dog bite incident tracking · Sonipat, Haryana</p>
        <div style={{ display: "flex", gap: 12, marginTop: 14, flexWrap: "wrap" }}>
          {[
            { label: "Total Reports", val: stats.total,    rgb: "148,163,184" },
            { label: "High Severity", val: stats.high,     rgb: "239,68,68"   },
            { label: "Resolved",      val: stats.resolved, rgb: "34,197,94"   },
            { label: "Hospitals",     val: MOCK_HOSPITALS.length, rgb: "14,165,233" },
          ].map(s => (
            <div key={s.label} style={{ background: `rgba(${s.rgb},.12)`, border: `1px solid rgba(${s.rgb},.3)`, borderRadius: 10, padding: "8px 16px", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: `rgb(${s.rgb})`, lineHeight: 1 }}>{s.val}</span>
              <span style={{ fontSize: 11, color: "#94a3b8", marginTop: 3, textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={{ display: "flex", height: "calc(100vh - 145px)" }}>

        {/* Sidebar */}
        <div style={{ width: 220, background: "#0f172a", borderRight: "1px solid rgba(255,255,255,.07)", padding: "16px 12px", overflowY: "auto", flexShrink: 0 }}>
          <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Filter by Severity</div>
          {filters.map(f => (
            <button key={f.key}
              onClick={() => setFilter(f.key)}
              style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "9px 12px", borderRadius: 8, border: filter === f.key ? `1px solid ${f.color}` : "1px solid transparent", background: filter === f.key ? `${f.color}22` : "transparent", color: filter === f.key ? f.color : "#94a3b8", cursor: "pointer", fontSize: 13, fontWeight: filter === f.key ? 600 : 400, marginBottom: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: "50%", background: f.color, flexShrink: 0, display: "inline-block" }} />
              {f.label}
            </button>
          ))}

          <button onClick={locateMe}
            style={{ marginTop: 24, width: "100%", padding: "10px 0", background: locating ? "#334155" : "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 8, color: "white", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {locating ? "Locating…" : "📍 My Location"}
          </button>

          {/* Legend */}
          <div style={{ marginTop: 16, padding: "10px 14px", background: "#1e293b", borderRadius: 8, fontSize: 12 }}>
            <div style={{ color: "#64748b", marginBottom: 8, fontWeight: 600 }}>Legend</div>
            {[["🔴","High"],["🟠","Medium"],["🟢","Low"],["🏥","Hospital"]].map(([icon, label]) => (
              <div key={label} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 5, color: "#94a3b8" }}>
                <span>{icon}</span><span style={{ fontSize: 12 }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Recent list */}
          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>Recent Reports</div>
            {incidents.slice(0, 4).map(inc => (
              <div key={inc._id}
                onClick={() => { setSelected(inc); leafletMap.current?.setView([inc.lat, inc.lng], 15); }}
                style={{ padding: "8px 10px", borderRadius: 8, marginBottom: 6, background: selected?._id === inc._id ? "#1e293b" : "transparent", border: "1px solid " + (selected?._id === inc._id ? "rgba(99,102,241,.4)" : "transparent"), cursor: "pointer" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#e2e8f0", marginBottom: 2 }}>{inc.location}</div>
                <div style={{ fontSize: 11, color: "#64748b" }}>{inc.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Map */}
        <div style={{ flex: 1, position: "relative" }}>
          <div ref={mapRef} style={{ width: "100%", height: "100%" }} />

          {/* Detail Panel */}
          {selected && (
            <div style={{ position: "absolute", bottom: 20, right: 20, width: 280, background: "#0f172a", border: "1px solid rgba(99,102,241,.35)", borderRadius: 14, padding: 16, zIndex: 1000, boxShadow: "0 8px 32px rgba(0,0,0,.5)" }}>
              <button onClick={() => setSelected(null)} style={{ position: "absolute", top: 10, right: 12, background: "none", border: "none", color: "#64748b", fontSize: 18, cursor: "pointer" }}>✕</button>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 10, color: "#e2e8f0" }}>📍 {selected.location}</div>
              <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
                <span style={{ padding: "2px 8px", borderRadius: 20, background: `${SEVERITY_COLOR[selected.severity]}22`, border: `1px solid ${SEVERITY_COLOR[selected.severity]}`, color: SEVERITY_COLOR[selected.severity], fontSize: 11, fontWeight: 600 }}>{selected.severity}</span>
                <span style={{ padding: "2px 8px", borderRadius: 20, background: `${STATUS_BADGE[selected.status]}22`, border: `1px solid ${STATUS_BADGE[selected.status]}`, color: STATUS_BADGE[selected.status], fontSize: 11, fontWeight: 600 }}>{selected.status}</span>
              </div>
              {[["Date", selected.date], ["Victim Age", `${selected.victimAge} yrs`], ["Coordinates", `${selected.lat.toFixed(4)}, ${selected.lng.toFixed(4)}`]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 6 }}>
                  <span style={{ color: "#64748b" }}>{k}</span>
                  <span style={{ color: "#e2e8f0", fontWeight: 600 }}>{v}</span>
                </div>
              ))}
              <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,.07)" }}>
                <div style={{ fontSize: 11, color: "#64748b", marginBottom: 6 }}>NEAREST HOSPITAL</div>
                <div style={{ fontSize: 12, color: "#0ea5e9", fontWeight: 600 }}>🏥 {MOCK_HOSPITALS[0].name}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}