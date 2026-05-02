import { useState, useEffect, useRef } from "react";

const GOLD = "#c9a84c";
const DARK = "#0f0d0a";
const DARK2 = "#1a1612";
const CREAM = "#f5efe3";
const CREAM2 = "#ede4d0";
const MUTED = "#8a7a60";
const TEXT = "#1a1612";
const BORDER = "#d4c4a0";
const WHITE = "#ffffff";
const GREEN = "#1a6b3a";
const RED = "#c0392b";

const DIOCESES = [
  { id:1, name:"Diocese of Lagos", province:"Province of Lagos", state:"Lagos", bishop:"Rt. Rev. Humphrey Bamisebi Olumakaiye", initials:"HO", since:"Consecrated 2014", secretary:"Ven. Samuel Adeyemi", phone:"+234 802 345 6789", email:"office@dioceseoflagos.org", website:"dioceseoflagos.org", address:"29 Marina, Lagos Island, Lagos State", color:"#8B1A1A", verified:true, mapX:38, mapY:72, dist:"3.2 km" },
  { id:2, name:"Diocese of Lagos Mainland", province:"Province of Lagos", state:"Lagos", bishop:"Rt. Rev. Adebayo Akinde", initials:"AA", since:"Consecrated 2018", secretary:"Ven. Tunde Fashola", phone:"+234 803 456 7890", email:"info@lagosmainalnd.org", website:"lagosmainalnd.org", address:"15 Broad Street, Lagos Mainland", color:"#1A4A8B", verified:true, mapX:40, mapY:68, dist:"5.8 km" },
  { id:3, name:"Diocese of Abuja", province:"Province of Abuja", state:"FCT", bishop:"Rt. Rev. Duke Akamisoko", initials:"DA", since:"Consecrated 2010", secretary:"Ven. Moses Angulu", phone:"+234 805 678 9012", email:"diocese@abujaanglican.org", website:"abujaanglican.org", address:"Plot 1234, Garki Area, Abuja FCT", color:"#2D6A4F", verified:true, mapX:54, mapY:38, dist:"12.4 km" },
  { id:4, name:"Diocese of Ibadan", province:"Province of Ibadan", state:"Oyo", bishop:"Rt. Rev. Joseph Akinfenwa", initials:"JA", since:"Consecrated 2005", secretary:"Ven. Olawale Awe", phone:"+234 807 890 1234", email:"contact@ibadandiocese.org", website:"ibadandiocese.org", address:"Bishop's Court, Molete, Ibadan", color:"#6B3A8B", verified:true, mapX:43, mapY:60, dist:"18.1 km" },
  { id:5, name:"Diocese of Benin", province:"Province of Benin", state:"Edo", bishop:"Rt. Rev. Peter Imasuen", initials:"PI", since:"Consecrated 2001", secretary:"Ven. Emmanuel Osagie", phone:"+234 808 901 2345", email:"diocese.benin@anglican.org", website:"benindiocese.org", address:"Cathedral Church Road, Benin City", color:"#8B6B1A", verified:true, mapX:48, mapY:62, dist:"24.7 km" },
  { id:6, name:"Diocese of Enugu", province:"Province of Niger", state:"Enugu", bishop:"Rt. Rev. Emmanuel Chukwuma", initials:"EC", since:"Consecrated 1996", secretary:"Ven. Chibueze Eze", phone:"+234 809 012 3456", email:"diocese@enuguanglican.org", website:"enuguanglican.org", address:"Bishop's House, GRA, Enugu State", color:"#1A5C8B", verified:true, mapX:58, mapY:52, dist:"31.2 km" },
  { id:7, name:"Diocese of Kano", province:"Province of Kaduna", state:"Kano", bishop:"Rt. Rev. Yusuf Janfalan", initials:"YJ", since:"Consecrated 2011", secretary:"Ven. Daniel Galadima", phone:"+234 810 123 4567", email:"kanodiocese@anglican.org", website:"kanodiocese.org.ng", address:"Sabon Gari, Kano, Kano State", color:"#8B1A3C", verified:false, mapX:50, mapY:22, dist:"38.5 km" },
  { id:8, name:"Diocese of Niger", province:"Province of Niger", state:"Anambra", bishop:"Rt. Rev. Godwin Izundu Okpala", initials:"GO", since:"Consecrated 2003", secretary:"Ven. Bartholomew Nwosu", phone:"+234 811 234 5678", email:"nigerdiocese@anglican.ng", website:"nigerdiocese.org", address:"Church House, Onitsha, Anambra", color:"#3C8B1A", verified:true, mapX:56, mapY:55, dist:"42.0 km" },
  { id:9, name:"Diocese of Niger Delta", province:"Province of Niger Delta", state:"Rivers", bishop:"Rt. Rev. Ralph Cornelius Ebirien", initials:"RE", since:"Consecrated 2007", secretary:"Ven. Sunday Pepple", phone:"+234 812 345 6789", email:"info@nigerdeltadiocese.org", website:"nigerdeltadiocese.org", address:"26 Diobu Street, Port Harcourt", color:"#1A6B5C", verified:true, mapX:53, mapY:70, dist:"46.8 km" },
  { id:10, name:"Diocese of Kaduna", province:"Province of Kaduna", state:"Kaduna", bishop:"Rt. Rev. Jonah Jubilee Samari", initials:"JS", since:"Consecrated 2012", secretary:"Ven. Philip Bulus", phone:"+234 813 456 7890", email:"diocese@kadunaanglican.org", website:"kadunaanglican.org", address:"Bishop's Court, Barnawa, Kaduna", color:"#6B1A8B", verified:true, mapX:48, mapY:28, dist:"52.3 km" },
  { id:11, name:"Diocese of Warri", province:"Province of Benin", state:"Delta", bishop:"Rt. Rev. Christian Ide", initials:"CI", since:"Consecrated 2016", secretary:"Ven. Julius Okpe", phone:"+234 814 567 8901", email:"diocesewarri@anglican.org", website:"warridiocese.org", address:"Dennis Memorial, Warri, Delta", color:"#8B4A1A", verified:false, mapX:45, mapY:66, dist:"58.1 km" },
  { id:12, name:"Diocese of Owerri", province:"Province of Niger Delta", state:"Imo", bishop:"Rt. Rev. Cyril Okorocha", initials:"CO", since:"Consecrated 2001", secretary:"Ven. Victor Nwachukwu", phone:"+234 815 678 9012", email:"info@owerrianglican.org", website:"owerrianglican.org", address:"Imo State Diocesan HQ, Owerri", color:"#1A3C8B", verified:true, mapX:60, mapY:62, dist:"63.7 km" },
];

const PROVINCES = ["All","Province of Lagos","Province of Abuja","Province of Benin","Province of Niger","Province of Ibadan","Province of Kaduna","Province of Niger Delta"];

// Cross icon component
function Cross({ size = 28, color = GOLD }) {
  const s = size, bar = s * 0.14, crossV = s * 0.72;
  return (
    <div style={{ width: s, height: s, position: "relative", flexShrink: 0 }}>
      <div style={{ position:"absolute", width: bar, height: s, background: color, left: "50%", transform:"translateX(-50%)", borderRadius: 1 }} />
      <div style={{ position:"absolute", width: s, height: bar, background: color, top:"26%", left: 0, borderRadius: 1 }} />
    </div>
  );
}

function Toast({ msg, icon, visible }) {
  return (
    <div style={{
      position:"absolute", bottom: 96, left: 16, right: 16,
      background: DARK2, color: CREAM,
      padding:"14px 18px", borderRadius: 14,
      display:"flex", alignItems:"center", gap: 10,
      fontSize: 13, fontWeight: 500,
      boxShadow:"0 8px 32px rgba(0,0,0,0.5)",
      border:`1px solid rgba(201,168,76,0.2)`,
      zIndex: 300,
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(16px)",
      transition:"all 0.3s cubic-bezier(0.22,1,0.36,1)",
      pointerEvents:"none",
    }}>
      <span style={{ fontSize: 18 }}>{icon}</span>
      <span>{msg}</span>
    </div>
  );
}

function DioceseCard({ d, onClick }) {
  return (
    <div onClick={() => onClick(d)} style={{
      display:"flex", alignItems:"center", gap: 14,
      padding:"14px 20px", background: WHITE,
      borderBottom:`1px solid ${CREAM2}`, cursor:"pointer",
      position:"relative", transition:"background 0.1s",
    }}
    onMouseEnter={e => e.currentTarget.style.background = CREAM}
    onMouseLeave={e => e.currentTarget.style.background = WHITE}
    >
      <div style={{
        width:48, height:48, borderRadius:14,
        background: d.color, display:"flex", alignItems:"center", justifyContent:"center",
        fontFamily:"Georgia,serif", fontSize:17, fontWeight:700, color:WHITE, flexShrink:0,
      }}>{d.initials}</div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:14, fontWeight:600, color:TEXT, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{d.name}</div>
        <div style={{ fontSize:12, color:MUTED, marginTop:2, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{d.bishop}</div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4, flexShrink:0 }}>
        <div style={{ fontSize:10, color:MUTED, background:CREAM, border:`1px solid ${BORDER}`, borderRadius:6, padding:"2px 7px" }}>{d.state}</div>
        {d.verified && <div style={{ width:8, height:8, background:GREEN, borderRadius:"50%" }} />}
      </div>
      <div style={{ fontSize:16, color:BORDER, marginLeft:4 }}>&#8250;</div>
    </div>
  );
}

// SCREENS
function SplashScreen({ onEnter }) {
  return (
    <div style={{ flex:1, background:DARK, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:0 }}>
      <div style={{ marginBottom:24, animation:"fadeIn 0.8s 0.2s both" }}>
        <Cross size={64} />
      </div>
      <div style={{ fontSize:9, letterSpacing:4, color:MUTED, textTransform:"uppercase", marginBottom:8, animation:"fadeIn 0.8s 0.5s both" }}>Church of Nigeria</div>
      <div style={{ fontFamily:"Georgia,serif", fontSize:30, color:CREAM, textAlign:"center", lineHeight:1.3, animation:"fadeIn 0.8s 0.7s both" }}>
        Digital<br/><span style={{ color:GOLD }}>Directory</span>
      </div>
      <div style={{ fontSize:12, color:MUTED, marginTop:10, letterSpacing:1, animation:"fadeIn 0.8s 0.9s both" }}>161+ Dioceses &middot; All of Nigeria</div>
      <button onClick={onEnter} style={{
        marginTop:48, background:GOLD, color:DARK, border:"none",
        padding:"16px 40px", borderRadius:100, fontFamily:"inherit",
        fontSize:14, fontWeight:700, cursor:"pointer", letterSpacing:0.5,
        animation:"fadeIn 0.8s 1.1s both",
        boxShadow:"0 4px 20px rgba(201,168,76,0.4)",
      }}>
        Explore Dioceses &rarr;
      </button>
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

function HomeScreen({ onOpenDiocese, onSearch }) {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? DIOCESES : DIOCESES.filter(d => d.province === filter);

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      {/* Header */}
      <div style={{ background:DARK, padding:"12px 20px 16px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <Cross size={28} />
            <div>
              <div style={{ fontSize:8, color:MUTED, letterSpacing:2, textTransform:"uppercase" }}>Church of Nigeria</div>
              <div style={{ fontFamily:"Georgia,serif", fontSize:16, color:CREAM, fontWeight:600 }}>Diocese Directory</div>
            </div>
          </div>
        </div>
        <div onClick={onSearch} style={{
          background:"rgba(255,255,255,0.1)", border:`1px solid rgba(255,255,255,0.12)`,
          borderRadius:12, padding:"12px 14px 12px 40px", color:"rgba(255,255,255,0.4)",
          fontSize:14, cursor:"text", position:"relative",
        }}>
          <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", fontSize:14 }}>&#128269;</span>
          Search diocese, bishop, state&hellip;
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"flex", background:DARK2, borderBottom:`1px solid rgba(255,255,255,0.06)` }}>
        {[["161","Dioceses"],["14","Provinces"],["108","Verified"]].map(([n,l]) => (
          <div key={l} style={{ flex:1, padding:"12px 0", textAlign:"center", borderRight:`1px solid rgba(255,255,255,0.06)` }}>
            <div style={{ fontFamily:"Georgia,serif", fontSize:20, color:GOLD, fontWeight:700 }}>{n}</div>
            <div style={{ fontSize:9, color:MUTED, letterSpacing:1, textTransform:"uppercase", marginTop:2 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display:"flex", gap:8, padding:"12px 20px", overflowX:"auto", background:WHITE, borderBottom:`1px solid ${BORDER}`, scrollbarWidth:"none" }}>
        {PROVINCES.map(p => (
          <button key={p} onClick={() => setFilter(p)} style={{
            flexShrink:0, padding:"6px 14px", borderRadius:100, fontSize:12, fontWeight:500,
            cursor:"pointer", border:`1px solid ${filter===p ? DARK : BORDER}`,
            background: filter===p ? DARK : "transparent",
            color: filter===p ? GOLD : TEXT,
            fontFamily:"inherit", whiteSpace:"nowrap", transition:"all 0.15s",
          }}>{p}</button>
        ))}
      </div>

      {/* List */}
      <div style={{ flex:1, overflowY:"auto" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 20px 6px" }}>
          <div style={{ fontFamily:"Georgia,serif", fontSize:18, fontWeight:600, color:TEXT }}>
            {filter === "All" ? "All Dioceses" : filter}
          </div>
          <div style={{ fontSize:12, color:MUTED }}>{filtered.length} dioceses</div>
        </div>
        {filtered.map(d => <DioceseCard key={d.id} d={d} onClick={onOpenDiocese} />)}
        <div style={{ height:24 }} />
      </div>
    </div>
  );
}

function ProfileScreen({ diocese, onBack, onToast }) {
  const [reportOpen, setReportOpen] = useState(false);
  if (!diocese) return null;
  const d = diocese;

  const share = () => {
    const text = `Diocese of ${d.name}\nBishop: ${d.bishop}\nPhone: ${d.phone}\nEmail: ${d.email}`;
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    onToast("📋", "Profile copied to clipboard!");
  };

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      {/* Hero */}
      <div style={{ background:DARK, padding:"12px 20px 22px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-10, top:-10, fontSize:120, color:"rgba(201,168,76,0.05)", fontFamily:"serif", lineHeight:1 }}>&#10013;</div>
        <div onClick={onBack} style={{ display:"flex", alignItems:"center", gap:8, color:GOLD, fontSize:13, fontWeight:500, cursor:"pointer", marginBottom:18, width:"fit-content" }}>
          &larr; Back
        </div>
        <div style={{ display:"inline-flex", alignItems:"center", gap:6, background:"rgba(201,168,76,0.15)", border:`1px solid rgba(201,168,76,0.3)`, borderRadius:100, padding:"4px 12px", fontSize:10, color:GOLD, letterSpacing:1, textTransform:"uppercase", marginBottom:10 }}>
          {d.verified ? "&#10022; Verified Diocese" : "Pending Verification"}
        </div>
        <div style={{ fontFamily:"Georgia,serif", fontSize:24, color:CREAM, fontWeight:700, lineHeight:1.25, marginBottom:6 }}>{d.name}</div>
        <div style={{ fontSize:12, color:MUTED }}>{d.province} &middot; {d.state} State</div>
      </div>

      <div style={{ flex:1, overflowY:"auto" }}>
        {/* Bishop card */}
        <div style={{ margin:"0 20px", background:WHITE, borderRadius:16, padding:16, display:"flex", alignItems:"center", gap:14, boxShadow:"0 4px 20px rgba(0,0,0,0.1)", position:"relative", zIndex:10, marginTop:-1 }}>
          <div style={{ width:56, height:56, borderRadius:"50%", background:d.color, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Georgia,serif", fontSize:20, fontWeight:700, color:WHITE, border:`2px solid ${GOLD}`, flexShrink:0 }}>
            {d.initials}
          </div>
          <div>
            <div style={{ fontSize:10, color:MUTED, textTransform:"uppercase", letterSpacing:1 }}>Bishop of the Diocese</div>
            <div style={{ fontSize:14, fontWeight:600, color:TEXT, marginTop:2, lineHeight:1.3 }}>{d.bishop}</div>
            <div style={{ fontSize:11, color:MUTED, marginTop:2 }}>{d.since}</div>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display:"flex", gap:10, padding:"16px 20px" }}>
          {[
            { icon:"&#128228;", label:"Share", action: share, bg:DARK, color:GOLD },
            { icon:"&#128205;", label:"Directions", action:() => onToast("&#128205;","Opening Maps..."), bg:CREAM2, color:TEXT },
            { icon:"&#9873;", label:"Report", action:() => setReportOpen(true), bg:"#fff0ee", color:RED },
          ].map(btn => (
            <button key={btn.label} onClick={btn.action} style={{
              flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:6,
              padding:"14px 6px", borderRadius:14, border:"none", cursor:"pointer",
              background:btn.bg, color:btn.color, fontFamily:"inherit", fontSize:11, fontWeight:600,
            }}>
              <span style={{ fontSize:20 }} dangerouslySetInnerHTML={{__html: btn.icon}} />
              {btn.label}
            </button>
          ))}
        </div>

        {/* Contact */}
        <div style={{ padding:"0 20px" }}>
          <div style={{ fontSize:10, textTransform:"uppercase", letterSpacing:2, color:MUTED, marginBottom:10 }}>Contact Information</div>
          <div style={{ background:WHITE, borderRadius:14, overflow:"hidden", border:`1px solid ${BORDER}` }}>
            {[
              { icon:"&#128222;", bg:"#f0f7ff", type:"Phone", value:d.phone },
              { icon:"&#128231;", bg:"#fff8f0", type:"Email", value:d.email },
              { icon:"&#127760;", bg:"#f0fff4", type:"Website", value:d.website },
            ].map((c,i) => (
              <div key={c.type} onClick={() => onToast(c.icon, `Opening ${c.type.toLowerCase()}...`)} style={{
                display:"flex", alignItems:"center", gap:14, padding:"13px 16px",
                borderBottom: i < 2 ? `1px solid ${CREAM2}` : "none", cursor:"pointer",
              }}>
                <div style={{ width:40, height:40, borderRadius:12, background:c.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }} dangerouslySetInnerHTML={{__html: c.icon}} />
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:10, color:MUTED, textTransform:"uppercase", letterSpacing:0.5 }}>{c.type}</div>
                  <div style={{ fontSize:13, fontWeight:500, color:TEXT, marginTop:2 }}>{c.value}</div>
                </div>
                <div style={{ fontSize:18, color:BORDER }}>&#8250;</div>
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div style={{ padding:"16px 20px 0" }}>
          <div style={{ fontSize:10, textTransform:"uppercase", letterSpacing:2, color:MUTED, marginBottom:10 }}>Diocese Details</div>
          <div style={{ background:WHITE, borderRadius:14, overflow:"hidden", border:`1px solid ${BORDER}` }}>
            {[
              ["Address", d.address],
              ["Secretary", d.secretary],
              ["Province", d.province],
            ].map(([label, val], i, arr) => (
              <div key={label} style={{ display:"flex", padding:"12px 16px", borderBottom: i < arr.length-1 ? `1px solid ${CREAM2}` : "none" }}>
                <div style={{ fontSize:11, color:MUTED, width:80, flexShrink:0, paddingTop:1 }}>{label}</div>
                <div style={{ fontSize:13, fontWeight:500, color:TEXT, flex:1, lineHeight:1.4 }}>{val}</div>
              </div>
            ))}
            <div style={{ display:"flex", padding:"12px 16px" }}>
              <div style={{ fontSize:11, color:MUTED, width:80, flexShrink:0 }}>Verified</div>
              <div style={{ display:"inline-flex", alignItems:"center", gap:4, background:"#f0faf4", border:"1px solid #b7e4c7", borderRadius:100, padding:"3px 10px", fontSize:10, color:GREEN, fontWeight:600 }}>
                &#10003; Confirmed Jan 2026
              </div>
            </div>
          </div>
        </div>
        <div style={{ height:24 }} />
      </div>

      {/* Report modal */}
      {reportOpen && (
        <div style={{ position:"absolute", inset:0, background:"rgba(10,8,6,0.7)", zIndex:200, display:"flex", alignItems:"flex-end" }} onClick={() => setReportOpen(false)}>
          <div style={{ width:"100%", background:WHITE, borderRadius:"24px 24px 0 0", padding:"20px 24px 40px" }} onClick={e => e.stopPropagation()}>
            <div style={{ width:36, height:4, background:BORDER, borderRadius:2, margin:"0 auto 16px" }} />
            <div style={{ fontFamily:"Georgia,serif", fontSize:20, fontWeight:700, color:TEXT, marginBottom:6 }}>Report Incorrect Info</div>
            <div style={{ fontSize:12, color:MUTED, marginBottom:18, lineHeight:1.5 }}>Help us keep the directory accurate. Your report goes to our admin team.</div>
            {["What's incorrect?", "Correct information (optional)", "Your email (optional)"].map((ph,i) => (
              <input key={i} placeholder={ph} style={{ width:"100%", border:`1px solid ${BORDER}`, borderRadius:12, padding:"12px 14px", fontFamily:"inherit", fontSize:13, color:TEXT, outline:"none", marginBottom:10, background:CREAM }} />
            ))}
            <button onClick={() => { setReportOpen(false); onToast("&#10003;","Report submitted. Thank you!"); }} style={{ width:"100%", padding:15, borderRadius:14, border:"none", background:DARK, color:GOLD, fontFamily:"inherit", fontSize:14, fontWeight:700, cursor:"pointer", marginBottom:10 }}>
              Submit Report
            </button>
            <button onClick={() => setReportOpen(false)} style={{ width:"100%", padding:15, borderRadius:14, border:"none", background:CREAM2, color:TEXT, fontFamily:"inherit", fontSize:14, fontWeight:600, cursor:"pointer" }}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function SearchScreen({ onOpenDiocese }) {
  const [query, setQuery] = useState("");
  const results = query.trim() === "" ? DIOCESES.slice(0,6) :
    DIOCESES.filter(d =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.bishop.toLowerCase().includes(query.toLowerCase()) ||
      d.state.toLowerCase().includes(query.toLowerCase()) ||
      d.province.toLowerCase().includes(query.toLowerCase())
    );

  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      <div style={{ background:DARK, padding:"12px 20px 16px" }}>
        <div style={{ fontSize:16, fontWeight:600, color:CREAM, marginBottom:12 }}>Search Dioceses</div>
        <div style={{ position:"relative" }}>
          <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", fontSize:14, color:MUTED }}>&#128269;</span>
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Diocese name, bishop, or state..."
            style={{ width:"100%", background:"rgba(255,255,255,0.1)", border:`1px solid rgba(201,168,76,0.4)`, borderRadius:12, padding:"12px 14px 12px 40px", fontFamily:"inherit", fontSize:14, color:CREAM, outline:"none" }}
          />
        </div>
      </div>
      <div style={{ padding:"10px 20px", fontSize:12, color:MUTED, background:WHITE, borderBottom:`1px solid ${BORDER}` }}>
        {query ? <><span style={{ color:GOLD, fontWeight:600 }}>{results.length}</span> results for &quot;{query}&quot;</> : "Search across 161 dioceses"}
      </div>
      <div style={{ flex:1, overflowY:"auto" }}>
        {results.length === 0 ? (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", padding:"48px 24px", textAlign:"center" }}>
            <div style={{ fontSize:48, marginBottom:16, opacity:0.3 }}>&#9962;</div>
            <div style={{ fontFamily:"Georgia,serif", fontSize:20, color:TEXT, marginBottom:8 }}>No Dioceses Found</div>
            <div style={{ fontSize:13, color:MUTED }}>Try a different search term</div>
          </div>
        ) : (
          <>
            <div style={{ padding:"12px 20px 4px", fontFamily:"Georgia,serif", fontSize:16, color:TEXT, fontWeight:600 }}>
              {query ? "Results" : "Suggested"}
            </div>
            {results.map(d => <DioceseCard key={d.id} d={d} onClick={onOpenDiocese} />)}
          </>
        )}
        <div style={{ height:24 }} />
      </div>
    </div>
  );
}

function MapScreen({ onOpenDiocese, onToast }) {
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      <div style={{ background:DARK, padding:"12px 20px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ fontFamily:"Georgia,serif", fontSize:20, color:CREAM, fontWeight:600 }}>Diocese Map</div>
        <button onClick={() => onToast("&#128205;","Locating nearest diocese...")} style={{ background:"rgba(255,255,255,0.08)", border:`1px solid rgba(255,255,255,0.12)`, borderRadius:10, padding:"8px 14px", color:CREAM, fontSize:12, fontFamily:"inherit", cursor:"pointer", display:"flex", gap:6, alignItems:"center" }}>
          &#128205; Near Me
        </button>
      </div>

      {/* Map */}
      <div style={{ flex:1, position:"relative", background:"#1a2535", overflow:"hidden", minHeight:0 }}>
        <svg viewBox="0 0 400 380" style={{ position:"absolute", inset:0, width:"100%", height:"100%", opacity:0.2 }}>
          <path d="M120,60 L160,40 L210,45 L260,50 L300,70 L330,100 L340,140 L330,180 L310,220 L280,250 L260,280 L230,300 L200,310 L170,300 L140,280 L110,250 L90,220 L80,180 L85,140 L100,100 Z" fill="none" stroke={GOLD} strokeWidth="2" />
          <line x1="0" y1="100" x2="400" y2="100" stroke={GOLD} strokeWidth="0.4" opacity="0.3" />
          <line x1="0" y1="200" x2="400" y2="200" stroke={GOLD} strokeWidth="0.4" opacity="0.3" />
          <line x1="100" y1="0" x2="100" y2="400" stroke={GOLD} strokeWidth="0.4" opacity="0.3" />
          <line x1="200" y1="0" x2="200" y2="400" stroke={GOLD} strokeWidth="0.4" opacity="0.3" />
          <line x1="300" y1="0" x2="300" y2="400" stroke={GOLD} strokeWidth="0.4" opacity="0.3" />
          <text x="105" y="72" fill={GOLD} fontSize="9" opacity="0.5">KANO</text>
          <text x="130" y="185" fill={GOLD} fontSize="9" opacity="0.5">ABUJA</text>
          <text x="100" y="255" fill={GOLD} fontSize="9" opacity="0.5">LAGOS</text>
        </svg>

        {/* Pins */}
        {DIOCESES.slice(0,10).map(d => (
          <div key={d.id} onClick={() => { setSelected(d.id === selected ? null : d.id); }} style={{
            position:"absolute",
            left:`${d.mapX}%`, top:`${d.mapY}%`,
            transform:"translate(-50%,-100%)",
            cursor:"pointer", zIndex: d.id === selected ? 20 : 10,
          }}>
            {d.id === selected && (
              <div style={{
                position:"absolute", bottom:"calc(100% + 6px)", left:"50%", transform:"translateX(-50%)",
                background:DARK, color:CREAM, fontSize:9, fontWeight:600,
                padding:"3px 8px", borderRadius:6, whiteSpace:"nowrap",
                border:`1px solid ${GOLD}`, zIndex:30,
              }}>
                {d.name.replace("Diocese of ","")}
              </div>
            )}
            <div style={{
              width: d.id === selected ? 18 : 12,
              height: d.id === selected ? 18 : 12,
              borderRadius:"50%",
              background: d.id === selected ? "#e2c470" : d.color,
              border:`2px solid ${WHITE}`,
              boxShadow:"0 2px 8px rgba(0,0,0,0.5)",
              transition:"all 0.2s",
            }} />
          </div>
        ))}

        {/* Legend */}
        <div style={{ position:"absolute", top:12, left:12, background:"rgba(10,8,6,0.8)", border:`1px solid rgba(201,168,76,0.3)`, borderRadius:10, padding:"10px 12px" }}>
          <div style={{ fontSize:9, color:MUTED, letterSpacing:1, marginBottom:6, textTransform:"uppercase" }}>Tap a pin</div>
          <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:10, color:CREAM }}>
            <div style={{ width:10, height:10, background:GOLD, borderRadius:"50%", border:"1px solid white" }} />
            Diocese HQ
          </div>
        </div>
      </div>

      {/* Bottom sheet */}
      <div style={{ background:WHITE, borderRadius:"20px 20px 0 0", padding:"14px 0 8px", boxShadow:"0 -8px 40px rgba(0,0,0,0.2)" }}>
        <div style={{ width:36, height:4, background:BORDER, borderRadius:2, margin:"0 auto 12px" }} />
        <div style={{ padding:"0 20px 8px", fontSize:10, color:MUTED, textTransform:"uppercase", letterSpacing:1.5 }}>Nearby Dioceses</div>
        {DIOCESES.slice(0,3).map(d => (
          <div key={d.id} onClick={() => onOpenDiocese(d)} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 20px", cursor:"pointer" }}
            onMouseEnter={e => e.currentTarget.style.background = CREAM}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}
          >
            <div style={{ width:40, height:40, borderRadius:12, background:d.color, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Georgia,serif", fontSize:15, fontWeight:700, color:WHITE, flexShrink:0 }}>{d.initials}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:13, fontWeight:600, color:TEXT }}>{d.name}</div>
              <div style={{ fontSize:11, color:MUTED, marginTop:1 }}>{d.bishop}</div>
            </div>
            <div style={{ fontSize:11, color:GOLD, fontWeight:600 }}>{d.dist}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutScreen() {
  return (
    <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
      <div style={{ background:DARK, padding:"20px 24px 28px", textAlign:"center" }}>
        <div style={{ margin:"0 auto 16px", width:"fit-content" }}><Cross size={52} /></div>
        <div style={{ fontFamily:"Georgia,serif", fontSize:22, color:CREAM, fontWeight:700, lineHeight:1.3 }}>Anglican Church<br/>of Nigeria</div>
        <div style={{ fontSize:12, color:MUTED, marginTop:6 }}>Digital Directory &middot; Phase 1</div>
      </div>
      <div style={{ flex:1, overflowY:"auto" }}>
        {[
          { label:"Directory Status", rows:[
            { icon:"&#128202;", bg:"#faf3e0", title:"161+ Dioceses", sub:"108 verified &middot; 53 pending", badge:"67%", badgeBg:"#f0faf4", badgeColor:GREEN },
            { icon:"&#128506;", bg:"#f0f7ff", title:"14 Provinces", sub:"All provinces mapped", badge:"&#10003;", badgeBg:"#f0faf4", badgeColor:GREEN },
            { icon:"&#128197;", bg:"#fff8f0", title:"Last Updated", sub:"April 2026" },
          ]},
          { label:"About This App", rows:[
            { icon:"&#10013;", bg:"#faf3e0", title:"Official ACN Directory", sub:"Read-only &middot; Phase 1" },
            { icon:"&#128231;", bg:"#f0f7ff", title:"Submit a Correction", sub:"directory@anglicannigeria.org", arrow:true },
            { icon:"&#128279;", bg:"#f0fff4", title:"Share This App", sub:"Invite other church members", arrow:true },
          ]},
          { label:"Version", rows:[
            { icon:"&#128196;", bg:"#faf3e0", title:"App Version", sub:"1.0.0 (Phase 1 &middot; Build 24)" },
            { icon:"&#128218;", bg:"#f0f7ff", title:"Data Source", sub:"ACN Yearbook 2025 &middot; Direct diocesan verification" },
          ]},
        ].map(section => (
          <div key={section.label} style={{ padding:"18px 20px 0" }}>
            <div style={{ fontSize:10, textTransform:"uppercase", letterSpacing:2, color:MUTED, marginBottom:10 }}>{section.label}</div>
            <div style={{ background:WHITE, borderRadius:14, overflow:"hidden", border:`1px solid ${BORDER}`, marginBottom:4 }}>
              {section.rows.map((row, i, arr) => (
                <div key={i} style={{ display:"flex", alignItems:"center", padding:"13px 16px", borderBottom: i < arr.length-1 ? `1px solid ${CREAM2}` : "none", gap:12 }}>
                  <div style={{ width:36, height:36, borderRadius:10, background:row.bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }} dangerouslySetInnerHTML={{__html: row.icon}} />
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13, fontWeight:500, color:TEXT }}>{row.title}</div>
                    <div style={{ fontSize:11, color:MUTED, marginTop:1 }} dangerouslySetInnerHTML={{__html: row.sub}} />
                  </div>
                  {row.badge && <div style={{ fontSize:10, padding:"3px 8px", borderRadius:6, background:row.badgeBg, color:row.badgeColor, fontWeight:600 }} dangerouslySetInnerHTML={{__html: row.badge}} />}
                  {row.arrow && <div style={{ fontSize:16, color:BORDER }}>&#8250;</div>}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div style={{ height:24 }} />
      </div>
    </div>
  );
}

// BOTTOM NAV
function BottomNav({ active, onChange }) {
  const tabs = [
    { id:"home", icon:"&#127968;", label:"Directory" },
    { id:"map", icon:"&#128506;", label:"Map" },
    { id:"search", icon:"&#128269;", label:"Search" },
    { id:"about", icon:"&#8505;&#65039;", label:"About" },
  ];
  return (
    <div style={{ height:80, background:WHITE, borderTop:`1px solid ${BORDER}`, display:"flex", alignItems:"flex-start", paddingTop:10, flexShrink:0 }}>
      {tabs.map(t => (
        <div key={t.id} onClick={() => onChange(t.id)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4, cursor:"pointer", padding:"6px 0" }}>
          <div style={{ fontSize:20 }} dangerouslySetInnerHTML={{__html: t.icon}} />
          <div style={{ fontSize:10, fontWeight:500, color: active === t.id ? GOLD : MUTED }}>{t.label}</div>
        </div>
      ))}
    </div>
  );
}

// ROOT APP
export default function App() {
  const [screen, setScreen] = useState("splash");
  const [prevTab, setPrevTab] = useState("home");
  const [selectedDiocese, setSelectedDiocese] = useState(null);
  const [toast, setToast] = useState({ visible:false, icon:"", msg:"" });
  const toastRef = useRef(null);

  const showToast = (icon, msg) => {
    setToast({ visible:true, icon, msg });
    clearTimeout(toastRef.current);
    toastRef.current = setTimeout(() => setToast(t => ({...t, visible:false})), 2500);
  };

  const openDiocese = (d) => {
    setSelectedDiocese(d);
    setPrevTab(screen);
    setScreen("profile");
  };

  const goBack = () => setScreen(prevTab);

  const switchTab = (tab) => {
    if (screen === "profile") setPrevTab(tab);
    setScreen(tab);
  };

  const showNav = screen !== "splash" && screen !== "profile";

  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"100vh", background:"#060402", fontFamily:"'DM Sans', system-ui, sans-serif" }}>
      {/* Phone shell */}
      <div style={{
        width:390, height:844, background:CREAM,
        borderRadius:48, overflow:"hidden", position:"relative",
        display:"flex", flexDirection:"column",
        boxShadow:"0 0 0 1px #333, 0 0 0 12px #111, 0 0 0 13px #2a2a2a, 0 60px 120px rgba(0,0,0,0.9)",
      }}>
        {/* Dynamic island */}
        <div style={{ position:"absolute", top:12, left:"50%", transform:"translateX(-50%)", width:126, height:34, background:"#000", borderRadius:20, zIndex:200 }} />

        {/* Status bar */}
        <div style={{ height:50, background: screen === "splash" || screen === "profile" || screen === "home" || screen === "map" ? DARK : DARK, display:"flex", alignItems:"flex-end", justifyContent:"space-between", padding:"0 28px 8px", position:"absolute", top:0, left:0, right:0, zIndex:100 }}>
          <span style={{ fontSize:15, fontWeight:600, color:CREAM, letterSpacing:-0.3 }}>9:41</span>
          <div style={{ display:"flex", gap:6, alignItems:"center" }}>
            <span style={{ fontSize:11, color:CREAM }}>&#9679;&#9679;&#9679;</span>
            <span style={{ fontSize:11, color:CREAM }}>&#128267;</span>
          </div>
        </div>

        {/* Screen area */}
        <div style={{ flex:1, display:"flex", flexDirection:"column", marginTop:50, overflow:"hidden" }}>
          {screen === "splash" && <SplashScreen onEnter={() => setScreen("home")} />}
          {screen === "home" && <HomeScreen onOpenDiocese={openDiocese} onSearch={() => setScreen("search")} />}
          {screen === "profile" && <ProfileScreen diocese={selectedDiocese} onBack={goBack} onToast={showToast} />}
          {screen === "search" && <SearchScreen onOpenDiocese={openDiocese} />}
          {screen === "map" && <MapScreen onOpenDiocese={openDiocese} onToast={showToast} />}
          {screen === "about" && <AboutScreen />}
        </div>

        {/* Bottom nav */}
        {showNav && <BottomNav active={screen} onChange={switchTab} />}

        {/* Toast */}
        <Toast visible={toast.visible} icon={toast.icon} msg={toast.msg} />
      </div>
    </div>
  );
}
