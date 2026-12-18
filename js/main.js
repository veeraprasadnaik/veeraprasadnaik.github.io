
(function(){
var P=[
["BB84-QKD-Simulator","Quantum","Python","Simulates the Bennett–Brassard 1984 quantum key distribution protocol between Alice and Bob, modelling quantum state transmission and basis reconciliation."],
["rv32im-soc","Processors","Verilog","Open-source RV32IM RISC-V SoC with a pipelined core, memory subsystem and configurable peripherals."],
["AXI4_Lite_Protocol_Verilog","Bus protocols","Verilog","AXI4-Lite protocol implementation in Verilog HDL."],
["AHB_Protocol_Verilog","Bus protocols","Verilog","Synthesizable master and slave modules with a verification testbench, waveform analysis and protocol-compliant data transfers."],
["APB_Protocol_Verilog","Bus protocols","Verilog","AMBA APB protocol implementation in Verilog HDL."],
["APB_Verilog_RTL_Design","Bus protocols","Verilog","RTL implementation of the AMBA APB protocol with simulation, testbench, waveform analysis and documentation."],
["SPI-Protocol-RTL","Bus protocols","Verilog","SPI protocol in Verilog on Vivado, covering simulation, synthesis, RTL analysis, floorplanning and timing analysis."],
["fpga-memory-design-vivado","Digital design","Verilog","Design, implementation and verification of RAM and ROM using Xilinx Vivado."],
["4-Bit-ALU-Design","Digital design","Verilog","4-bit ALU with arithmetic and logical operations and a self-checking testbench."],
["8-bit-ALU-design","Digital design","Verilog","8-bit ALU supporting fundamental arithmetic and logical operations."],
["siso-shift-register-verilog","Digital design","Verilog","Serial-In Serial-Out shift register in Vivado with simulation and timing analysis."],
["Traffic-light-controller-rtl","Digital design","Verilog","FSM-based RTL traffic light controller for VLSI design and simulation."],
["Smart-washing-machine-fsm","Digital design","Verilog","FSM washing machine controller covering filling, washing, rinsing and spinning cycles."],
["DIGITAL-STOP-WATCH-","Digital design","RTL","Digital stopwatch built with RTL."],
["cmos-logic-gates-design","Digital design","Circuits","CMOS logic gates from NMOS and PMOS transistors, analysing delay, rise time and fall time."],
["-Digital-Voting-Machine","Embedded & hardware","Hardware","Electronic system that records and counts votes automatically."],
["Smart-dustbin-automation","Embedded & hardware","Arduino","Lid opens automatically when an ultrasonic sensor detects someone close, driven by a servo motor."],
["Arduino-L298N-Motor-Driver","Embedded & hardware","Arduino","DC motor control with Arduino and an L298N driver for robotics and automation."],
["-Regulated--12v-power-supply","Embedded & hardware","Circuits","230V AC to ±12V DC regulated dual power supply using 7812 and 7912 regulators."],
["-5V-Transistor-Relay-Driver-Circuit","Embedded & hardware","Circuits","Transistor-switched relay driver with a protection diode, controlled by a low-power signal."]];
var cats=["All"].concat(P.map(function(p){return p[1]}).filter(function(c,i,a){return a.indexOf(c)==i}));
var fl=document.getElementById("fl"),gr=document.getElementById("gr");
function draw(c){gr.innerHTML=P.filter(function(p){return c=="All"||p[1]==c}).map(function(p){return '<a class="card" href="https://github.com/veeraprasadnaik/'+p[0]+'"><div class="meta"><span>'+p[1]+'</span><span>'+p[2]+'</span></div><h3>'+p[0].replace(/[-_]+/g," ").trim()+'</h3><p>'+p[3]+'</p><div class="meta"><span>GitHub ↗</span></div></a>'}).join("")}
cats.forEach(function(c,i){var b=document.createElement("button");b.textContent=c;if(!i)b.className="on";b.onclick=function(){fl.querySelectorAll("button").forEach(function(x){x.className=""});b.className="on";draw(c)};fl.appendChild(b)});
draw("All");

document.getElementById("hm").innerHTML="0000000001000000000000000000000000000000000000000000000000000000000000000000000000000000014111221321111111010010010000000001010000000000000000000000000000000000000000000000000000000000000000000000000000000000001433001110000000001000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000021100000010000000000000000000000000000000012000".split("").map(function(l){return '<i class="'+(l>0?"l"+l:"")+'"></i>'}).join("");

var S=[["Core","RTL &amp; digital design, FSM design, FPGA fundamentals, simulation &amp; verification, STA"],["Languages","Verilog HDL, SystemVerilog (basics), C, Assembly (8051), Bash (basics), Python"],["Protocols &amp; architecture","RISC-V (RV32I, RV32IM, RV64), AMBA: AXI, AXI4-Lite, AXI4-Stream, AHB, APB, ACE, CHI"],["EDA tools","Cadence Genus, Cadence Innovus, Xilinx Vivado, Icarus Verilog, GTKWave, Linux (basics)"],["Quantum &amp; photonics","Optical photonics, BB84 QKD, post-quantum cryptography"],["Other tools","Keil uVision, LTspice, Microwind, DSCH, EasyEDA, Arduino IDE"]];
document.getElementById("sk").innerHTML=S.map(function(s){return '<div class="card"><h3>'+s[0]+'</h3><div class="chips">'+s[1].split(", ").map(function(x){return "<span>"+x+"</span>"}).join("")+"</div></div>"}).join("");

var R=["RTL Design Engineer","Verilog · FPGA · RISC-V","Quantum · Photonics · Post-quantum crypto","VLSI chips that talk to photons"],ri=0,ci=0,del=false,ty=document.getElementById("ty");
(function t(){var w=R[ri];ci+=del?-1:1;ty.textContent=w.slice(0,ci);var d=del?35:70;if(!del&&ci==w.length){del=true;d=1400}else if(del&&ci==0){del=false;ri=(ri+1)%R.length;d=300}setTimeout(t,d)})();

var bb=document.getElementById("bb"),ky=document.getElementById("ky"),N=14;
function run(){var a=[],ab=[],bs=[],i;for(i=0;i<N;i++){a.push(Math.random()<.5?1:0);ab.push(Math.random()<.5?"+":"×");bs.push(Math.random()<.5?"+":"×")}
function row(h,arr){return '<tr><td class="h">'+h+"</td>"+arr.map(function(x,j){return '<td data-i="'+j+'">'+x+"</td>"}).join("")+"</tr>"}
bb.innerHTML=row("Alice bit",a)+row("Alice basis",ab)+row("Bob basis",bs);ky.textContent="";var key="",j=0;clearInterval(run.t);
run.t=setInterval(function(){if(j>=N){clearInterval(run.t);return}var ok=ab[j]==bs[j];bb.querySelectorAll('[data-i="'+j+'"]').forEach(function(e){e.className=ok?"ok":"no"});if(ok)key+=a[j];ky.textContent="Shared key: "+(key||"…");j++},320)}
document.getElementById("rn").onclick=run;run();

var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");e.target.querySelectorAll("[data-n]").forEach(function(n){var T=+n.dataset.n,d=+n.dataset.d||0,s=null;(function f(ts){s=s||ts;var p=Math.min((ts-s)/1200,1);n.textContent=(T*p).toFixed(d);if(p<1)requestAnimationFrame(f)})(performance.now())});io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});

var cv=document.getElementById("q"),x=cv.getContext("2d"),W,H,m={x:-999,y:-999},tx=0,ty2=0,mx=0,my=0,t=0,fls=document.querySelectorAll(".fl");
var WV=[["0,240,255",.14,46,.0042,.9],["180,76,255",.29,58,.0031,.7],["255,61,242",.45,50,.0052,1.1],["37,244,139",.61,42,.0036,.6],["61,123,255",.77,54,.0029,.8],["255,176,32",.91,34,.0062,1.2]],ph=[],st=[];
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;ph=[];st=[];WV.forEach(function(w,k){for(var n=0;n<5;n++)ph.push({k:k,x:Math.random()*W,s:1.2+Math.random()*2.2})});for(var n=0;n<60;n++)st.push({x:Math.random()*W,y:Math.random()*H,p:Math.random()*6.28})}
function wy(k,xx){var w=WV[k],a=w[2]*(1+Math.abs(mx)*.9),y=H*w[1]+my*80*(k%2?1:-1)*(.5+k*.15);y+=a*Math.sin(xx*w[3]*6.28+t*w[4])+a*.45*Math.sin(xx*w[3]*13-t*w[4]*1.6);var d=xx-m.x;return y+(m.y-y)*.35*Math.exp(-d*d/36000)}
addEventListener("resize",rs);
addEventListener("pointermove",function(e){m.x=e.clientX;m.y=e.clientY;tx=e.clientX/W-.5;ty2=e.clientY/H-.5;fls.forEach(function(f){var d=+f.dataset.d;f.style.transform="translate3d("+(tx*d*2)+"px,"+(ty2*d*2)+"px,0)"})});
rs();var still=matchMedia("(prefers-reduced-motion:reduce)").matches;
function fr(){t+=.02;mx+=(tx-mx)*.06;my+=(ty2-my)*.06;x.globalCompositeOperation="source-over";x.clearRect(0,0,W,H);x.globalCompositeOperation="lighter";
st.forEach(function(s){s.p+=.03;x.fillStyle="rgba(200,220,255,"+(.25+.25*Math.sin(s.p))+")";x.fillRect(s.x-mx*30,s.y-my*30,1.6,1.6)});
WV.forEach(function(w,k){var p=new Path2D();for(var xx=-10;xx<=W+10;xx+=10){var y=wy(k,xx);xx<0?p.moveTo(xx,y):p.lineTo(xx,y)}
x.strokeStyle="rgba("+w[0]+",.12)";x.lineWidth=9;x.stroke(p);x.strokeStyle="rgba("+w[0]+",.6)";x.lineWidth=1.6;x.stroke(p)});
ph.forEach(function(q){q.x+=q.s;if(q.x>W+30)q.x=-30;var w=WV[q.k],c=w[0],y=wy(q.k,q.x);
x.beginPath();for(var b=0;b<=14;b++){var bx=q.x-b*3.5;b?x.lineTo(bx,wy(q.k,bx)):x.moveTo(bx,wy(q.k,bx))}
x.strokeStyle="rgba("+c+",.55)";x.lineWidth=2.4;x.stroke();
x.shadowBlur=18;x.shadowColor="rgb("+c+")";x.fillStyle="#fff";x.beginPath();x.arc(q.x,y,2.6,0,6.28);x.fill();x.shadowBlur=0});
if(!still)requestAnimationFrame(fr)}
fr();
})();
