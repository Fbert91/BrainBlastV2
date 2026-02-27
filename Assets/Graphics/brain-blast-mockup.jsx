import { useState, useEffect, useRef } from "react";

const WORLDS = [
  { id: 1, name: "Garden",   emoji: "🌿", color: "#4ade80", dark: "#16a34a", locked: false, target: "Sum to 10",  tiles: "Any 2+",     grid: "4×5" },
  { id: 2, name: "Ocean",    emoji: "🌊", color: "#38bdf8", dark: "#0284c7", locked: false, target: "Sum to 12",  tiles: "Any 2+",     grid: "5×5" },
  { id: 3, name: "Mountain", emoji: "⛰️", color: "#a78bfa", dark: "#7c3aed", locked: true,  target: "Sum to 10",  tiles: "Exactly 3",  grid: "5×6" },
  { id: 4, name: "Space",    emoji: "🚀", color: "#f472b6", dark: "#be185d", locked: true,  target: "Sum to 15",  tiles: "Exactly 3",  grid: "5×6" },
  { id: 5, name: "Crystal",  emoji: "💎", color: "#facc15", dark: "#b45309", locked: true,  target: "Mixed",      tiles: "Exactly 4",  grid: "6×6" },
];

const TILE_COLORS = ["#f87171","#fb923c","#facc15","#4ade80","#38bdf8","#a78bfa","#f472b6","#34d399"];

function useCountup(target, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setVal(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target]);
  return val;
}

function Particles({ active }) {
  if (!active) return null;
  return (
    <div style={{ position:"absolute",inset:0,pointerEvents:"none",overflow:"hidden" }}>
      {Array.from({ length: 18 }).map((_, i) => (
        <div key={i} style={{
          position:"absolute",
          left:`${15+Math.random()*70}%`, top:`${15+Math.random()*70}%`,
          width:6+Math.random()*8, height:6+Math.random()*8,
          borderRadius:Math.random()>0.5?"50%":"3px",
          background:TILE_COLORS[Math.floor(Math.random()*TILE_COLORS.length)],
          animation:`burst 0.9s ease-out forwards`,
          animationDelay:`${Math.random()*0.3}s`,
        }} />
      ))}
    </div>
  );
}

function Stars({ count=3, size=28 }) {
  return (
    <div style={{ display:"flex",gap:8,justifyContent:"center" }}>
      {[1,2,3].map(s => (
        <span key={s} style={{
          fontSize:size,
          filter:s<=count?"drop-shadow(0 0 6px gold)":"grayscale(1) opacity(0.25)",
          animation:s<=count?`starPop 0.4s ${s*0.15}s both`:"none"
        }}>⭐</span>
      ))}
    </div>
  );
}

// ── Splash ────────────────────────────────────────────────────────────────────
function SplashScreen({ onNext }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(()=>setShow(true),150); setTimeout(onNext,3000); }, []);
  return (
    <div style={{ background:"linear-gradient(135deg,#0f0c29,#302b63,#24243e)",width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:16,position:"relative" }}>
      <div style={{ opacity:show?1:0,transform:show?"scale(1)":"scale(0.5)",transition:"all 0.7s cubic-bezier(.34,1.56,.64,1)",textAlign:"center" }}>
        <div style={{ fontSize:80,filter:"drop-shadow(0 0 28px rgba(168,85,247,0.9))" }}>🧠</div>
        <div style={{ fontFamily:"Georgia,serif",fontStyle:"italic",fontSize:14,color:"#a78bfa",letterSpacing:10,textTransform:"uppercase",marginTop:12 }}>Pito Games</div>
        <div style={{ fontSize:10,color:"#4b5563",letterSpacing:4,marginTop:4 }}>presents</div>
      </div>
      <div style={{ position:"absolute",bottom:40,left:"12%",right:"12%" }}>
        <div style={{ height:3,background:"#1f2937",borderRadius:2 }}>
          <div style={{ height:"100%",width:show?"100%":"0%",background:"linear-gradient(90deg,#7c3aed,#a78bfa,#38bdf8)",borderRadius:2,transition:"width 2.6s linear" }} />
        </div>
        <div style={{ fontSize:10,color:"#374151",letterSpacing:3,textAlign:"center",marginTop:6 }}>Loading…</div>
      </div>
    </div>
  );
}

// ── Menu ──────────────────────────────────────────────────────────────────────
function MenuScreen({ onPlay, onHowTo }) {
  const [hover, setHover] = useState(null);
  return (
    <div style={{ background:"linear-gradient(160deg,#0f172a 0%,#1e1b4b 55%,#0f172a 100%)",width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"space-between",padding:"36px 0 28px",position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",top:-80,right:-80,width:240,height:240,borderRadius:"50%",background:"radial-gradient(circle,rgba(139,92,246,0.22),transparent 70%)",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:-60,left:-60,width:180,height:180,borderRadius:"50%",background:"radial-gradient(circle,rgba(56,189,248,0.18),transparent 70%)",pointerEvents:"none" }} />

      <div style={{ textAlign:"center",animation:"slideDown 0.6s ease" }}>
        <div style={{ fontSize:70,animation:"float 3s ease-in-out infinite",filter:"drop-shadow(0 0 16px rgba(167,139,250,0.6))" }}>🧠</div>
        <div style={{ fontFamily:"Georgia,serif",fontStyle:"italic",fontSize:42,fontWeight:900,background:"linear-gradient(135deg,#a78bfa,#38bdf8,#4ade80)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",letterSpacing:-1,lineHeight:1.1,marginTop:6 }}>Brain<br/>Blast</div>
        <div style={{ fontSize:10,color:"#4b5563",letterSpacing:5,marginTop:8,textTransform:"uppercase" }}>Number Puzzle</div>
      </div>

      <div style={{ display:"flex",gap:10,animation:"fadeIn 0.8s 0.3s both" }}>
        {[3,7,5,2,8].map((n,i)=>(
          <div key={i} style={{ width:46,height:46,borderRadius:14,background:TILE_COLORS[i],display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:22,color:"#fff",boxShadow:`0 4px 14px ${TILE_COLORS[i]}99`,transform:`rotate(${[-6,-3,0,3,6][i]}deg)`,animation:`float 3s ${i*0.18}s ease-in-out infinite` }}>
            {n}
          </div>
        ))}
      </div>

      <div style={{ display:"flex",flexDirection:"column",gap:13,width:"80%",animation:"slideUp 0.6s 0.4s both" }}>
        <button
          onMouseEnter={()=>setHover("play")} onMouseLeave={()=>setHover(null)}
          onClick={onPlay}
          style={{ padding:"16px 0",borderRadius:20,border:"none",background:hover==="play"?"linear-gradient(135deg,#6d28d9,#4338ca)":"linear-gradient(135deg,#a78bfa,#7c3aed)",color:"#fff",fontSize:18,fontWeight:800,letterSpacing:2,cursor:"pointer",boxShadow:"0 6px 24px rgba(139,92,246,0.55)",transform:hover==="play"?"scale(1.04)":"scale(1)",transition:"all 0.2s" }}>
          ▶  PLAY
        </button>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={onHowTo} style={{ flex:1,padding:"12px 0",borderRadius:16,border:"2px solid rgba(167,139,250,0.35)",background:"rgba(139,92,246,0.09)",color:"#a78bfa",fontSize:13,fontWeight:700,cursor:"pointer" }}>❓ How to Play</button>
          <button style={{ flex:1,padding:"12px 0",borderRadius:16,border:"2px solid rgba(56,189,248,0.35)",background:"rgba(56,189,248,0.09)",color:"#38bdf8",fontSize:13,fontWeight:700,cursor:"pointer" }}>🏆 Leaderboard</button>
        </div>
        <div style={{ display:"flex",gap:10,justifyContent:"center" }}>
          {["🔊","⚙️","📤"].map((ic,i)=>(
            <button key={i} style={{ width:44,height:44,borderRadius:12,border:"none",background:"rgba(255,255,255,0.06)",color:"#fff",fontSize:20,cursor:"pointer" }}>{ic}</button>
          ))}
        </div>
      </div>
      <div style={{ fontSize:10,color:"#1f2937",letterSpacing:2 }}>v1.0.0 · Pito Games</div>
    </div>
  );
}

// ── How To Play ───────────────────────────────────────────────────────────────
function HowToScreen({ onBack }) {
  const steps = [
    { icon:"👆", title:"Tap Tiles", desc:"Select number tiles from the grid by tapping them one at a time." },
    { icon:"🔢", title:"Hit the Target", desc:"Choose tiles whose numbers add up exactly to the target sum (e.g. 10)." },
    { icon:"🎯", title:"Clear the Board", desc:"Clear all tiles before time runs out. Stuck? Try a different combo!" },
    { icon:"⚡", title:"Earn Combos", desc:"Quickly clearing groups builds your combo multiplier for bonus points." },
    { icon:"⭐", title:"Collect Stars", desc:"Faster clears + perfect board = 3 stars. Stars unlock new worlds!" },
  ];
  return (
    <div style={{ background:"linear-gradient(160deg,#0f172a,#1e1b4b)",width:"100%",height:"100%",display:"flex",flexDirection:"column" }}>
      <div style={{ display:"flex",alignItems:"center",padding:"20px 18px 12px",gap:12 }}>
        <button onClick={onBack} style={{ background:"rgba(255,255,255,0.09)",border:"none",color:"#fff",fontSize:18,width:36,height:36,borderRadius:10,cursor:"pointer" }}>←</button>
        <div style={{ fontFamily:"Georgia,serif",fontStyle:"italic",fontSize:22,fontWeight:900,color:"#fff" }}>How to Play</div>
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"0 18px 24px",display:"flex",flexDirection:"column",gap:12 }}>
        {steps.map((s,i)=>(
          <div key={i} style={{ display:"flex",gap:14,padding:"14px 14px",borderRadius:16,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(167,139,250,0.14)",animation:`slideUp 0.4s ${i*0.09}s both` }}>
            <div style={{ fontSize:30,minWidth:36,textAlign:"center",marginTop:2 }}>{s.icon}</div>
            <div>
              <div style={{ fontWeight:800,fontSize:14,color:"#fff",marginBottom:4 }}>{s.title}</div>
              <div style={{ fontSize:12,color:"#9ca3af",lineHeight:1.55 }}>{s.desc}</div>
            </div>
          </div>
        ))}
        <div style={{ padding:"14px",borderRadius:16,background:"rgba(167,139,250,0.07)",border:"1px solid rgba(167,139,250,0.2)",marginTop:4 }}>
          <div style={{ fontWeight:800,fontSize:13,color:"#a78bfa",marginBottom:10 }}>🌍 World Guide</div>
          {WORLDS.map(w=>(
            <div key={w.id} style={{ display:"flex",justifyContent:"space-between",marginBottom:7 }}>
              <span style={{ fontSize:12,color:"#9ca3af" }}>{w.emoji} {w.name}</span>
              <span style={{ fontSize:12,color:w.color,fontWeight:600 }}>{w.target} · {w.tiles}</span>
            </div>
          ))}
        </div>
        <button onClick={onBack} style={{ padding:"14px 0",borderRadius:16,border:"none",background:"linear-gradient(135deg,#a78bfa,#7c3aed)",color:"#fff",fontSize:16,fontWeight:800,cursor:"pointer",marginTop:4 }}>🚀 Let's Play!</button>
      </div>
    </div>
  );
}

// ── World Select ──────────────────────────────────────────────────────────────
function WorldSelectScreen({ onBack, onSelect }) {
  const [sel, setSel] = useState(null);
  return (
    <div style={{ background:"linear-gradient(160deg,#0f172a,#1e1b4b)",width:"100%",height:"100%",display:"flex",flexDirection:"column",overflow:"hidden" }}>
      <div style={{ display:"flex",alignItems:"center",padding:"20px 18px 10px",gap:12 }}>
        <button onClick={onBack} style={{ background:"rgba(255,255,255,0.09)",border:"none",color:"#fff",fontSize:18,width:36,height:36,borderRadius:10,cursor:"pointer" }}>←</button>
        <div style={{ fontFamily:"Georgia,serif",fontStyle:"italic",fontSize:22,fontWeight:900,color:"#fff" }}>Choose World</div>
        <div style={{ marginLeft:"auto",fontSize:13,color:"#a78bfa",fontWeight:700 }}>⭐ 142</div>
      </div>
      <div style={{ padding:"0 18px 10px" }}>
        <div style={{ fontSize:10,color:"#4b5563",letterSpacing:2,marginBottom:4,textTransform:"uppercase" }}>Progress · 2 / 5 Unlocked</div>
        <div style={{ height:5,background:"#1f2937",borderRadius:3 }}>
          <div style={{ height:"100%",width:"40%",background:"linear-gradient(90deg,#a78bfa,#38bdf8)",borderRadius:3 }} />
        </div>
      </div>
      <div style={{ flex:1,overflowY:"auto",padding:"0 14px 14px",display:"flex",flexDirection:"column",gap:11 }}>
        {WORLDS.map((w,i)=>(
          <div key={w.id} onClick={()=>!w.locked&&(setSel(w.id),setTimeout(()=>onSelect(w),260))}
            style={{
              borderRadius:20,padding:"15px 16px",cursor:w.locked?"not-allowed":"pointer",
              background:sel===w.id?`linear-gradient(135deg,${w.dark}88,${w.color}22)`:"rgba(30,27,75,0.85)",
              border:`1.5px solid ${w.locked?"rgba(255,255,255,0.04)":w.color+"44"}`,
              opacity:w.locked?0.52:1,
              transform:sel===w.id?"scale(0.97)":"scale(1)",
              transition:"all 0.18s",
              animation:`slideUp 0.4s ${i*0.07}s both`,
              display:"flex",alignItems:"center",gap:13,position:"relative",overflow:"hidden"
            }}>
            {!w.locked&&<div style={{ position:"absolute",right:-30,top:-30,width:100,height:100,borderRadius:"50%",background:`radial-gradient(circle,${w.color}1a,transparent 70%)`,pointerEvents:"none" }} />}
            <div style={{ fontSize:36,filter:w.locked?"grayscale(1)":"none" }}>{w.emoji}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:800,fontSize:16,color:w.locked?"#374151":"#fff",marginBottom:2 }}>{w.name}</div>
              <div style={{ fontSize:11,color:w.locked?"#1f2937":w.color,fontWeight:600 }}>{w.target} · {w.tiles} · {w.grid}</div>
              {!w.locked&&<div style={{ display:"flex",gap:2,marginTop:4 }}>{[1,2,3].map(s=><span key={s} style={{ fontSize:11,opacity:s<=2?1:0.25 }}>⭐</span>)}</div>}
            </div>
            <div style={{ fontSize:w.locked?22:12,color:w.locked?"#374151":w.color,fontWeight:700 }}>{w.locked?"🔒":"Lv 1-40 ›"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Gameplay ──────────────────────────────────────────────────────────────────
const GRID = [
  [3,7,2,5],[1,8,4,6],[9,2,7,3],[5,4,1,8],[6,3,5,2]
];

function GameplayScreen({ world, onVictory, onGameOver, onBack }) {
  const w = world || WORLDS[0];
  const [selected, setSelected] = useState([]);
  const [cleared, setCleared] = useState([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [time, setTime] = useState(60);
  const [flash, setFlash] = useState(null);
  const [shake, setShake] = useState(false);
  const [burst, setBurst] = useState(false);
  const timerRef = useRef(null);

  useEffect(()=>{
    timerRef.current = setInterval(()=>setTime(t=>{
      if(t<=1){ clearInterval(timerRef.current); setTimeout(()=>onGameOver(score),400); return 0; }
      return t-1;
    }),1000);
    return ()=>clearInterval(timerRef.current);
  },[]);

  const isCleared=(r,c)=>cleared.some(([cr,cc])=>cr===r&&cc===c);
  const isSelected=(r,c)=>selected.some(([sr,sc])=>sr===r&&sc===c);

  const handleTile=(r,c)=>{
    if(isCleared(r,c)) return;
    if(isSelected(r,c)){ setSelected(s=>s.filter(([sr,sc])=>!(sr===r&&sc===c))); return; }
    const newSel=[...selected,[r,c]];
    setSelected(newSel);
    const sum=newSel.reduce((a,[row,col])=>a+GRID[row][col],0);
    if(sum===10&&newSel.length>=2){
      const gained=100+(newSel.length-2)*50;
      setScore(s=>s+gained); setCombo(c=>c+1);
      setCleared(cl=>[...cl,...newSel]); setSelected([]);
      setFlash("success"); setBurst(true);
      setTimeout(()=>{ setFlash(null); setBurst(false); },600);
      const total=cleared.length+newSel.length;
      if(total>=GRID.flat().length){ clearInterval(timerRef.current); setTimeout(()=>onVictory(score+gained+time*10+200),800); }
    } else if(sum>10){
      setShake(true); setFlash("fail");
      setTimeout(()=>{ setSelected([]); setShake(false); setFlash(null); },480);
    }
  };

  const timerColor=time>30?"#4ade80":time>15?"#facc15":"#f87171";

  return (
    <div style={{ background:`linear-gradient(160deg,${w.dark}22,#0f172a)`,width:"100%",height:"100%",display:"flex",flexDirection:"column",position:"relative",overflow:"hidden" }}>
      <Particles active={burst} />

      {/* Top HUD */}
      <div style={{ padding:"16px 16px 6px",display:"flex",alignItems:"center",gap:10 }}>
        <button onClick={onBack} style={{ background:"rgba(255,255,255,0.08)",border:"none",color:"#fff",fontSize:16,width:32,height:32,borderRadius:10,cursor:"pointer" }}>←</button>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:10,color:"#4b5563",letterSpacing:2,textTransform:"uppercase" }}>Level 3 · {w.emoji} {w.name}</div>
          <div style={{ fontSize:11,color:w.color,fontWeight:600,marginTop:1 }}>Sum to 10 · Any 2+ tiles</div>
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ fontSize:10,color:"#4b5563",letterSpacing:1 }}>SCORE</div>
          <div style={{ fontSize:24,fontWeight:900,color:"#fff",fontFamily:"monospace",lineHeight:1 }}>{score.toLocaleString()}</div>
        </div>
      </div>

      {/* Timer */}
      <div style={{ padding:"0 16px 4px" }}>
        <div style={{ height:7,background:"#1f2937",borderRadius:4,overflow:"hidden" }}>
          <div style={{ height:"100%",width:`${(time/60)*100}%`,background:`linear-gradient(90deg,${timerColor},${timerColor}bb)`,borderRadius:4,transition:"width 1s linear,background 0.5s" }} />
        </div>
        <div style={{ display:"flex",justifyContent:"space-between",marginTop:3 }}>
          <div style={{ fontSize:11,color:timerColor,fontWeight:700 }}>⏱ {time}s</div>
          {combo>0&&<div style={{ fontSize:11,color:"#facc15",fontWeight:700 }}>🔥 {combo}× Combo!</div>}
        </div>
      </div>

      {/* Sum indicator */}
      <div style={{ textAlign:"center",marginBottom:6,minHeight:36,display:"flex",alignItems:"center",justifyContent:"center" }}>
        {selected.length>0?(
          <div style={{ display:"inline-flex",alignItems:"center",gap:8,background:"rgba(255,255,255,0.07)",borderRadius:20,padding:"6px 18px",border:`1.5px solid ${flash==="success"?"#4ade8077":flash==="fail"?"#f8717177":"rgba(255,255,255,0.1)"}`,transition:"border 0.2s" }}>
            <span style={{ fontSize:11,color:"#6b7280" }}>Sum:</span>
            <span style={{ fontSize:22,fontWeight:900,color:flash==="success"?"#4ade80":flash==="fail"?"#f87171":"#fff",fontFamily:"monospace",transition:"color 0.2s" }}>
              {selected.reduce((a,[r,c])=>a+GRID[r][c],0)}
            </span>
            <span style={{ fontSize:11,color:"#4b5563" }}>/ 10</span>
          </div>
        ):(
          <div style={{ fontSize:11,color:"#374151" }}>Tap tiles that sum to 10</div>
        )}
      </div>

      {/* Grid */}
      <div style={{ flex:1,display:"flex",alignItems:"center",justifyContent:"center",padding:"0 14px" }}>
        <div style={{ transform:shake?"translateX(5px)":"translateX(0)",transition:"transform 0.06s" }}>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:9,width:272 }}>
            {GRID.map((row,r)=>row.map((val,c)=>{
              const cl=isCleared(r,c), sel=isSelected(r,c);
              const tc=TILE_COLORS[(r*4+c)%TILE_COLORS.length];
              return (
                <button key={`${r}-${c}`} onClick={()=>handleTile(r,c)}
                  style={{
                    width:"100%",aspectRatio:"1",borderRadius:14,border:"none",cursor:cl?"default":"pointer",
                    background:cl?"rgba(255,255,255,0.03)":sel?tc:`${tc}2e`,
                    color:cl?"transparent":sel?"#fff":tc,
                    fontSize:20,fontWeight:900,fontFamily:"monospace",
                    boxShadow:sel?`0 4px 18px ${tc}99,inset 0 1px 0 rgba(255,255,255,0.25)`:cl?"none":`0 2px 8px rgba(0,0,0,0.35)`,
                    transform:sel?"scale(1.09) translateY(-2px)":"scale(1)",
                    transition:"all 0.15s cubic-bezier(.34,1.56,.64,1)",
                    outline:sel?`2px solid ${tc}`:"none", outlineOffset:2,
                  }}>
                  {cl?"":val}
                </button>
              );
            }))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ padding:"8px 14px 22px",display:"flex",gap:10 }}>
        <button onClick={()=>setSelected([])} style={{ flex:1,padding:"10px 0",borderRadius:14,border:"1.5px solid rgba(248,113,113,0.35)",background:"rgba(248,113,113,0.08)",color:"#f87171",fontSize:12,fontWeight:700,cursor:"pointer" }}>✕ Clear</button>
        <button style={{ flex:1,padding:"10px 0",borderRadius:14,border:"1.5px solid rgba(250,204,21,0.35)",background:"rgba(250,204,21,0.08)",color:"#facc15",fontSize:12,fontWeight:700,cursor:"pointer" }}>💡 Hint</button>
        <button onClick={()=>{ clearInterval(timerRef.current); onVictory(score+time*10+200); }} style={{ flex:1,padding:"10px 0",borderRadius:14,border:"1.5px solid rgba(74,222,128,0.35)",background:"rgba(74,222,128,0.08)",color:"#4ade80",fontSize:12,fontWeight:700,cursor:"pointer" }}>✔ Demo Win</button>
      </div>
    </div>
  );
}

// ── Victory ───────────────────────────────────────────────────────────────────
function VictoryScreen({ score, onNext, onReplay, onHome }) {
  const animScore = useCountup(score);
  const [showD, setShowD] = useState(false);
  useEffect(()=>{ setTimeout(()=>setShowD(true),900); },[]);
  return (
    <div style={{ background:"linear-gradient(160deg,#0f172a,#14532d,#0f172a)",width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"space-between",padding:"30px 20px",position:"relative",overflow:"hidden" }}>
      <Particles active={true} />
      <div style={{ position:"absolute",top:0,left:0,right:0,bottom:0,background:"radial-gradient(ellipse at 50% 25%,rgba(74,222,128,0.14),transparent 60%)",pointerEvents:"none" }} />

      <div style={{ textAlign:"center",animation:"popIn 0.6s cubic-bezier(.34,1.56,.64,1)" }}>
        <div style={{ fontSize:68,animation:"float 2s ease-in-out infinite" }}>🏆</div>
        <div style={{ fontFamily:"Georgia,serif",fontStyle:"italic",fontSize:38,fontWeight:900,color:"#4ade80",textShadow:"0 0 30px rgba(74,222,128,0.5)",marginTop:4 }}>Brilliant!</div>
        <div style={{ fontSize:11,color:"#4b5563",letterSpacing:3,textTransform:"uppercase",marginTop:6 }}>Level 3 Complete</div>
      </div>

      <div style={{ textAlign:"center" }}>
        <Stars count={3} size={38} />
        <div style={{ fontSize:54,fontWeight:900,fontFamily:"monospace",color:"#fff",marginTop:12,textShadow:"0 0 20px rgba(74,222,128,0.35)" }}>
          {animScore.toLocaleString()}
        </div>
        <div style={{ fontSize:11,color:"#4ade80",fontWeight:600,letterSpacing:3 }}>POINTS</div>
      </div>

      <div style={{ opacity:showD?1:0,transform:showD?"translateY(0)":"translateY(18px)",transition:"all 0.5s",width:"100%",display:"flex",flexDirection:"column",gap:7 }}>
        {[["🎯 Clears","7 × +100","#fff"],["⚡ Combo Bonus","3 × +50","#f472b6"],["⏱ Time Bonus","42s × 10","#38bdf8"],["✨ Perfect Clear","+200","#facc15"]].map(([l,v,col])=>(
          <div key={l} style={{ display:"flex",justifyContent:"space-between",padding:"8px 13px",borderRadius:11,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(74,222,128,0.1)" }}>
            <span style={{ fontSize:12,color:"#9ca3af" }}>{l}</span>
            <span style={{ fontSize:12,color:col,fontWeight:700,fontFamily:"monospace" }}>{v}</span>
          </div>
        ))}
      </div>

      <div style={{ display:"flex",flexDirection:"column",gap:10,width:"100%" }}>
        <button onClick={onNext} style={{ padding:"15px 0",borderRadius:18,border:"none",background:"linear-gradient(135deg,#16a34a,#4ade80)",color:"#fff",fontSize:17,fontWeight:800,cursor:"pointer",boxShadow:"0 6px 22px rgba(74,222,128,0.42)",letterSpacing:1 }}>
          ▶  Next Level
        </button>
        <div style={{ display:"flex",gap:10 }}>
          <button onClick={onReplay} style={{ flex:1,padding:"11px 0",borderRadius:14,border:"1.5px solid rgba(167,139,250,0.35)",background:"rgba(139,92,246,0.09)",color:"#a78bfa",fontSize:13,fontWeight:700,cursor:"pointer" }}>🔄 Replay</button>
          <button onClick={onHome} style={{ flex:1,padding:"11px 0",borderRadius:14,border:"1.5px solid rgba(156,163,175,0.25)",background:"rgba(255,255,255,0.04)",color:"#9ca3af",fontSize:13,fontWeight:700,cursor:"pointer" }}>🏠 Home</button>
          <button style={{ flex:1,padding:"11px 0",borderRadius:14,border:"1.5px solid rgba(56,189,248,0.35)",background:"rgba(56,189,248,0.08)",color:"#38bdf8",fontSize:13,fontWeight:700,cursor:"pointer" }}>📤 Share</button>
        </div>
      </div>
    </div>
  );
}

// ── Game Over ─────────────────────────────────────────────────────────────────
function GameOverScreen({ score, onReplay, onHome }) {
  return (
    <div style={{ background:"linear-gradient(160deg,#0f172a,#450a0a,#0f172a)",width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"space-between",padding:"36px 20px",position:"relative",overflow:"hidden" }}>
      <div style={{ position:"absolute",top:0,left:0,right:0,bottom:0,background:"radial-gradient(ellipse at 50% 28%,rgba(248,113,113,0.12),transparent 60%)",pointerEvents:"none" }} />

      <div style={{ textAlign:"center",animation:"popIn 0.5s cubic-bezier(.34,1.56,.64,1)" }}>
        <div style={{ fontSize:76,filter:"drop-shadow(0 0 20px rgba(248,113,113,0.5))" }}>💥</div>
        <div style={{ fontFamily:"Georgia,serif",fontStyle:"italic",fontSize:36,fontWeight:900,color:"#f87171",textShadow:"0 0 30px rgba(248,113,113,0.45)",marginTop:8 }}>Time's Up!</div>
        <div style={{ fontSize:11,color:"#4b5563",letterSpacing:2,textTransform:"uppercase",marginTop:6 }}>Level 3 · 🌿 Garden</div>
      </div>

      <div style={{ textAlign:"center" }}>
        <Stars count={1} size={34} />
        <div style={{ fontSize:50,fontWeight:900,fontFamily:"monospace",color:"#fff",marginTop:12,opacity:0.65 }}>
          {(score||340).toLocaleString()}
        </div>
        <div style={{ fontSize:11,color:"#4b5563",letterSpacing:2 }}>FINAL SCORE</div>
      </div>

      <div style={{ width:"100%",background:"rgba(248,113,113,0.07)",border:"1px solid rgba(248,113,113,0.18)",borderRadius:16,padding:"14px 14px",display:"flex",flexDirection:"column",gap:8 }}>
        <div style={{ fontSize:10,color:"#f87171",fontWeight:700,letterSpacing:2,textTransform:"uppercase",marginBottom:2 }}>Result Breakdown</div>
        {[["🔴 Tiles Remaining","8 tiles (−400 pts)"],["🎯 Groups Cleared","3 groups (+300)"],["⏱ Time Expired","0s remaining (+0)"]].map(([l,v])=>(
          <div key={l} style={{ display:"flex",justifyContent:"space-between" }}>
            <span style={{ fontSize:12,color:"#9ca3af" }}>{l}</span>
            <span style={{ fontSize:12,color:"#f87171",fontWeight:600 }}>{v}</span>
          </div>
        ))}
      </div>

      <div style={{ fontSize:12,color:"#374151",textAlign:"center",fontStyle:"italic",padding:"0 16px",lineHeight:1.6 }}>
        💡 Tip: Look for pairs like 3+7, 4+6, or 2+8 to clear quickly!
      </div>

      <div style={{ display:"flex",flexDirection:"column",gap:10,width:"100%" }}>
        <button onClick={onReplay} style={{ padding:"15px 0",borderRadius:18,border:"none",background:"linear-gradient(135deg,#b91c1c,#f87171)",color:"#fff",fontSize:17,fontWeight:800,cursor:"pointer",boxShadow:"0 6px 22px rgba(248,113,113,0.38)",letterSpacing:1 }}>
          🔄  Try Again
        </button>
        <button onClick={onHome} style={{ padding:"12px 0",borderRadius:14,border:"1.5px solid rgba(156,163,175,0.25)",background:"rgba(255,255,255,0.04)",color:"#9ca3af",fontSize:14,fontWeight:700,cursor:"pointer" }}>🏠 Home</button>
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("splash");
  const [world, setWorld] = useState(WORLDS[0]);
  const [finalScore, setFinalScore] = useState(0);

  const NAV = [["splash","Splash"],["menu","Menu"],["howto","How-To"],["worldSelect","Worlds"],["gameplay","Play"],["victory","Victory"],["gameover","Game Over"]];

  return (
    <div style={{ minHeight:"100vh",background:"#060910",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",fontFamily:"'Helvetica Neue',Helvetica,Arial,sans-serif",padding:"16px 0 24px" }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
        ::-webkit-scrollbar{display:none}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-22px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes popIn{from{opacity:0;transform:scale(0.65)}to{opacity:1;transform:scale(1)}}
        @keyframes starPop{from{opacity:0;transform:scale(0) rotate(-30deg)}to{opacity:1;transform:scale(1) rotate(0deg)}}
        @keyframes burst{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--tx,40px),var(--ty,-60px)) scale(0)}}
        button{font-family:inherit}
      `}</style>

      {/* Screen navigator */}
      <div style={{ display:"flex",gap:5,marginBottom:16,flexWrap:"wrap",justifyContent:"center",maxWidth:400 }}>
        {NAV.map(([id,label])=>(
          <button key={id} onClick={()=>setScreen(id)}
            style={{ padding:"4px 11px",borderRadius:20,border:"none",background:screen===id?"#7c3aed":"rgba(255,255,255,0.08)",color:screen===id?"#fff":"#6b7280",fontSize:10,fontWeight:700,cursor:"pointer",letterSpacing:0.5,transition:"all 0.2s" }}>
            {label}
          </button>
        ))}
      </div>

      {/* Phone frame */}
      <div style={{ width:375,height:720,borderRadius:46,overflow:"hidden",position:"relative",boxShadow:"0 0 0 8px #111827,0 0 0 10px #1f2937,0 32px 80px rgba(0,0,0,0.8)",background:"#0f172a" }}>
        {/* Notch */}
        <div style={{ position:"absolute",top:0,left:"50%",transform:"translateX(-50%)",width:100,height:24,background:"#111827",borderRadius:"0 0 16px 16px",zIndex:99,display:"flex",alignItems:"center",justifyContent:"center",gap:6 }}>
          <div style={{ width:8,height:8,borderRadius:"50%",background:"#1f2937" }} />
          <div style={{ width:30,height:6,borderRadius:3,background:"#1f2937" }} />
        </div>

        <div style={{ width:"100%",height:"100%",position:"relative" }}>
          {screen==="splash"&&<SplashScreen onNext={()=>setScreen("menu")} />}
          {screen==="menu"&&<MenuScreen onPlay={()=>setScreen("worldSelect")} onHowTo={()=>setScreen("howto")} />}
          {screen==="howto"&&<HowToScreen onBack={()=>setScreen("menu")} />}
          {screen==="worldSelect"&&<WorldSelectScreen onBack={()=>setScreen("menu")} onSelect={w=>{setWorld(w);setScreen("gameplay");}} />}
          {screen==="gameplay"&&<GameplayScreen world={world} onVictory={s=>{setFinalScore(s);setScreen("victory");}} onGameOver={s=>{setFinalScore(s);setScreen("gameover");}} onBack={()=>setScreen("worldSelect")} />}
          {screen==="victory"&&<VictoryScreen score={finalScore||1470} onNext={()=>setScreen("gameplay")} onReplay={()=>setScreen("gameplay")} onHome={()=>setScreen("menu")} />}
          {screen==="gameover"&&<GameOverScreen score={finalScore||340} onReplay={()=>setScreen("gameplay")} onHome={()=>setScreen("menu")} />}
        </div>
      </div>

      <div style={{ marginTop:16,fontSize:10,color:"#1f2937",letterSpacing:2,textAlign:"center" }}>
        BRAIN BLAST · UI MOCKUP · PITO GAMES © 2025
      </div>
    </div>
  );
}
