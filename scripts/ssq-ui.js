(function(){
  "use strict";
  const panel=document.createElement("section");
  panel.className="card";
  panel.style.cssText="margin:16px 0;padding:16px;border:1px solid #ddd;border-radius:12px";
  panel.innerHTML=`
    <h2>智能选号 · V2.0</h2>
    <p>历史统计模拟，仅供研究与娱乐。</p>
    <div style="display:flex;flex-wrap:wrap;gap:10px">
      <label>选号策略
        <select id="smartMode">
          <option value="random">纯随机</option>
          <option value="hot">热号策略</option>
          <option value="cold">冷号策略</option>
          <option value="omission">遗漏策略</option>
          <option value="balanced">均衡策略</option>
          <option value="combined">综合策略</option>
        </select>
      </label>
      <label>统计范围
        <select id="smartRange">
          <option value="10">最近10期</option>
          <option value="30" selected>最近30期</option>
          <option value="50">最近50期</option>
          <option value="100">最近100期</option>
          <option value="0">全部历史</option>
        </select>
      </label>
      <label>模拟数量
        <select id="smartCount">
          <option value="1">1注</option>
          <option value="5" selected>5注</option>
          <option value="10">10注</option>
          <option value="20">20注</option>
        </select>
      </label>
      <button id="smartRun">生成模拟号码</button>
    </div>
    <p id="smartStatus" role="status"></p>
    <div id="smartResults"></div>
    <small>历史频率与遗漏不能提高公平随机开奖的单注中奖概率。</small>
  `;
  const anchor=document.getElementById("results");
  if(anchor) anchor.after(panel);
  else document.body.appendChild(panel);
  const el=id=>document.getElementById(id);
  el("smartRun").addEventListener("click",async()=>{
    const btn=el("smartRun");
    btn.disabled=true;
    el("smartResults").replaceChildren();
    el("smartStatus").textContent="正在读取历史数据...";
    try{
      const res=await fetch("./history.json",{cache:"no-store"});
      if(!res.ok) throw new Error("数据读取失败");
      const history=await res.json();
      const mode=el("smartMode").value;
      const range=Number(el("smartRange").value);
      const count=Number(el("smartCount").value);
      for(let i=0;i<count;i++){
        const ticket=window.SSQStrategies.generate(history,mode,range);
        const row=document.createElement("div");
        row.style.cssText="display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:12px 0";
        const label=document.createElement("span");
        label.textContent="第"+(i+1)+"注";
        row.appendChild(label);
        [...ticket.red,ticket.blue].forEach((n,j)=>{
          const b=document.createElement("span");
          b.textContent=String(n).padStart(2,"0");
          b.style.cssText="display:inline-flex;width:32px;height:32px;align-items:center;justify-content:center;border-radius:50%;color:white;font-weight:bold;background:"+(j===6?"#2563eb":"#c92735");
          row.appendChild(b);
        });
        el("smartResults").appendChild(row);
      }
      el("smartStatus").textContent="模拟完成，历史记录："+history.length+"期";
    }catch(e){
      el("smartResults").replaceChildren();
      el("smartStatus").textContent="运行失败："+e.message;
    }finally{
      btn.disabled=false;
    }
  });
})();
