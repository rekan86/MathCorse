const chapters = [
 {title:"Graphs and Linear Models",topics:["Graphs and linear models","Linear models and rates of change","Functions and their graphs"]},
 {title:"Limits",topics:["Introduction to calculus","Finding limits graphically and numerically","Evaluating limits","Continuous functions","Infinite limits"]},
 {title:"Differentiation",topics:["Differentiation and the tangent problem","Differentiation rules","Implicit differentiation and higher derivatives","Rates of change"]},
 {title:"Applications of Differentiation",topics:["First derivative test","Second derivative test","Limits at infinity","Curve sketching","Optimization"]},
 {title:"Integration",topics:["Indefinite integrals","Definite integrals","Integration methods","Applications of integrals"]},
 {title:"Conic Sections",topics:["Conic sections","Classifying conic sections","Quadratic equations with two variables"]},
 {title:"Complex Numbers and Geometry",topics:["Various forms of a complex number","Complex numbers and geometry"]}
];
const $=id=>document.getElementById(id);
let currentChapter=0,currentTopic=chapters[0].topics[0],currentQuestion=0,currentData=null;
let stats=JSON.parse(localStorage.getItem("cm_stats")||'{"opened":0,"answers":0,"topics":[]}');
const save=()=>localStorage.setItem("cm_stats",JSON.stringify(stats));
function renderChapters(){
 $("chapterNav").innerHTML=chapters.map((c,i)=>`<button class="chapter-link" data-chapter="${i}"><b>${String(i+1).padStart(2,"0")}</b>${c.title}</button>`).join("");
 $("chapterCards").innerHTML=chapters.map((c,i)=>`<article class="chapter-card" data-chapter="${i}"><div class="chapter-top"><div class="chapter-num">${String(i+1).padStart(2,"0")}</div><span class="chapter-arrow">↗</span></div><h3>${c.title}</h3><p>${c.topics.slice(0,2).join(" · ")}</p><div class="card-bottom"><span>${c.topics.length} topics</span><span>Explore →</span></div></article>`).join("");
 document.querySelectorAll("[data-chapter]").forEach(el=>el.addEventListener("click",()=>openChapter(+el.dataset.chapter)));
 $("chapterCount").textContent=`${chapters.length} chapters · ${chapters.reduce((a,c)=>a+c.topics.length,0)} topics`;
}
function showView(name){
 document.querySelectorAll(".view").forEach(v=>v.classList.remove("active-view"));
 $(name+"View").classList.add("active-view");
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
 $("crumbCurrent").textContent=name==="dashboard"?"Dashboard":name==="practice"?"Practice room":"My progress";
 if(name==="progress")renderProgress();
 $("sidebar").classList.remove("open");
}
function openChapter(i){currentChapter=i;currentTopic=chapters[i].topics[0];showView("practice");$("practiceTitle").textContent=chapters[i].title;$("practiceSubtitle").textContent="Select a topic, then learn with a guided example and fresh practice.";renderTopics();newQuestion();}
function renderTopics(){
 $("topicCount").textContent=chapters[currentChapter].topics.length+" topics";
 $("topicList").innerHTML=chapters[currentChapter].topics.map((t,i)=>`<button class="topic-btn ${t===currentTopic?"selected":""}" data-topic="${i}">${String(i+1).padStart(2,"0")} · ${t}</button>`).join("");
 document.querySelectorAll("[data-topic]").forEach(b=>b.addEventListener("click",()=>{currentTopic=chapters[currentChapter].topics[+b.dataset.topic];renderTopics();newQuestion();}));
 $("topicHeading").textContent=currentTopic;$("questionChapter").textContent="CHAPTER "+(currentChapter+1);
}
const rand=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const fmt=n=>Number.isInteger(n)?String(n):Number(n.toFixed(2)).toString();
function buildQuestion(){
 const t=currentTopic.toLowerCase();
 if(t.includes("linear")||t.includes("rate of change")||t.includes("graph")){
  let x1=rand(-5,4),x2=x1+rand(1,5),m=rand(-5,6)||2,b=rand(-6,7),y1=m*x1+b,y2=m*x2+b;
  if(t.includes("rate"))return {q:`A car's distance is modelled by d(t) = ${m}t + ${b}. What is its constant rate of change?`,hint:"For a linear model d(t) = mt + b, the rate of change is the coefficient of t.",answer:`The model is d(t) = ${m}t + ${b}. In a linear model, the coefficient of t gives the constant rate of change.`,final:`${m} distance units per time unit`};
  return {q:`Find the slope of the line passing through (${x1}, ${y1}) and (${x2}, ${y2}).`,hint:"Use m = (y₂ − y₁) / (x₂ − x₁). Subtract the y-values and divide by the difference in x-values.",answer:`Step 1: Use the slope formula: m = (y₂ − y₁) / (x₂ − x₁).<br>Step 2: Substitute: m = (${y2} − ${y1}) / (${x2} − ${x1}).<br>Step 3: Simplify the numerator and denominator.`,final:`m = ${m}`};
 }
 if(t.includes("limit")||t.includes("continu")){
  let a=rand(-4,5),k=rand(2,6),c=rand(-5,5);
  if(t.includes("infinite"))return {q:`Evaluate the limit: lim (x → ${a})  ${k}/(x − ${a})².`,hint:"The denominator approaches zero through positive values because it is squared. Consider what happens to a positive constant divided by a very small positive number.",answer:`As x approaches ${a}, (x − ${a})² approaches 0 from the positive side. The numerator stays positive. The quotient grows without bound.`,final:`+∞`};
  return {q:`Evaluate: lim (x → ${a}) (${k}x + ${c}).`,hint:"This is a polynomial (linear) function, so it is continuous. Substitute x = ${a}.",answer:`Step 1: A linear function is continuous everywhere.<br>Step 2: Substitute x = ${a}: ${k}(${a}) + (${c}).<br>Step 3: Calculate the result.`,final:fmt(k*a+c)};
 }
 if(t.includes("tangent")||t.includes("differentiation")||t.includes("derivative")||t.includes("rate")){
  let n=rand(2,6),a=rand(1,5),b=rand(-6,6),x=rand(-3,4);
  if(t.includes("implicit"))return {q:`Given x² + y² = ${n*n}, find dy/dx.`,hint:"Differentiate both sides with respect to x. Remember that d(y²)/dx = 2y(dy/dx).",answer:`Differentiate implicitly: 2x + 2y(dy/dx) = 0.<br>Move 2x to the other side, then divide by 2y.`,final:`dy/dx = −x/y`};
  return {q:`Differentiate the function f(x) = ${n}x² ${b<0?"−":"+"} ${Math.abs(b)}x.`,hint:"Use the power rule: d/dx(xⁿ) = nxⁿ⁻¹. Differentiate each term separately.",answer:`Step 1: d/dx(${n}x²) = ${2*n}x.<br>Step 2: d/dx(${b}x) = ${b}.<br>Step 3: Add the derivatives.`,final:`f′(x) = ${2*n}x ${b<0?"−":"+"} ${Math.abs(b)}`};
 }
 if(t.includes("first derivative")||t.includes("optimization")){
  let a=rand(1,5),b=rand(-5,5);
  return {q:`For f(x) = x² ${b<0?"−":"+"} ${Math.abs(b)}x, find the critical number.`,hint:"Differentiate f(x), set f′(x) = 0, and solve for x.",answer:`f′(x) = 2x ${b<0?"−":"+"} ${Math.abs(b)}. Set it equal to zero and solve.`,final:`x = ${fmt(-b/2)}`};
 }
 if(t.includes("second derivative")||t.includes("curve sketch")){
  let a=rand(1,5),b=rand(-5,5);
  return {q:`Find the second derivative of f(x) = ${a}x³ ${b<0?"−":"+"} ${Math.abs(b)}x².`,hint:"Differentiate once to get f′(x), then differentiate again.",answer:`First derivative: f′(x) = ${3*a}x² ${b<0?"−":"+"} ${2*Math.abs(b)}x.<br>Differentiate again.`,final:`f″(x) = ${6*a}x ${b<0?"−":"+"} ${2*Math.abs(b)}`};
 }
 if(t.includes("integral")||t.includes("integration")){
  let n=rand(2,7),b=rand(-5,5);
  if(t.includes("definite"))return {q:`Evaluate ∫₀² ${n}x dx.`,hint:"First find the antiderivative, then evaluate F(2) − F(0).",answer:`An antiderivative is F(x) = ${n/2}x². Evaluate at the upper and lower limits: F(2) − F(0).`,final:fmt(2*n)};
  return {q:`Find ∫ (${n}x ${b<0?"−":"+"} ${Math.abs(b)}) dx.`,hint:"Integrate each term. Increase the power of x by one, then divide by the new power. Do not forget + C.",answer:`Integrate term by term: ∫ ${n}x dx = ${n/2}x² and ∫ ${b} dx = ${b}x. Add the constant of integration.`,final:`${n/2}x² ${b<0?"−":"+"} ${Math.abs(b)}x + C`};
 }
 if(t.includes("conic")||t.includes("quadratic")){
  let a=rand(1,5),b=rand(1,5);
  return {q:`Identify the conic represented by x²/${a*a} + y²/${b*b} = 1.`,hint:"Compare the equation with the standard forms of a circle, ellipse, parabola and hyperbola.",answer:"Both squared variables are added and have positive coefficients. If the denominators differ, the graph is an ellipse; if they are equal, it is a circle.",final:a===b?"Circle":"Ellipse"};
 }
 if(t.includes("complex")){
  let a=rand(1,8),b=rand(1,8);
  return {q:`Write z = ${a} + ${b}i in modulus-argument form.`,hint:"The modulus is r = √(a² + b²). The argument θ satisfies tan θ = b/a (first quadrant here).",answer:`Modulus: r = √(${a}² + ${b}²) = √${a*a+b*b}.<br>Argument: θ = tan⁻¹(${b}/${a}).`,final:`z = √${a*a+b*b}(cos θ + i sin θ), where θ = tan⁻¹(${b}/${a})`};
 }
 return {q:`For the function f(x) = ${rand(2,6)}x² + ${rand(1,8)}, identify the degree of the polynomial.`,hint:"The degree is the highest exponent of x with a non-zero coefficient.",answer:"Look at the highest power of x in the expression.",final:"2"};
}
function newQuestion(){
 currentQuestion++;currentData=buildQuestion();stats.opened++;save();$("questionNumber").textContent="QUESTION "+String(currentQuestion).padStart(3,"0");$("questionText").textContent=currentData.q;$("hintText").textContent=currentData.hint;$("hintBox").classList.add("hidden");$("answerBox").classList.add("hidden");$("answerBtn").textContent="Show answer ↗";$("difficulty").textContent=currentQuestion%4===0?"CHALLENGE":currentQuestion%3===0?"INTERMEDIATE":"FOUNDATION";$("streakCount").textContent=stats.answers;document.querySelectorAll(".dot").forEach((d,i)=>d.classList.toggle("active",i===((currentQuestion-1)%4)));
}
function showAnswer(){
 if($("answerBox").classList.contains("hidden")){stats.answers++;save();$("streakCount").textContent=stats.answers;}
 $("answerText").innerHTML=`<div class="answer-steps"><p>${currentData.answer}</p><div class="final-answer">Final answer: ${currentData.final}</div></div>`;$("answerBox").classList.remove("hidden");$("answerBtn").textContent="Answer revealed ✓";
}
function renderProgress(){
 $("statOpened").textContent=stats.opened;$("statAnswers").textContent=stats.answers;$("statTopics").textContent=stats.topics.length;
 $("progressMessage").textContent=stats.opened?`You have opened ${stats.opened} questions and revealed ${stats.answers} explanations. Keep building your understanding.`:"Your learning activity will appear here after you begin.";
 $("topicProgress").innerHTML=stats.topics.length?stats.topics.map(t=>`<div class="progress-row"><div class="progress-row-head"><b>${t}</b><span>Practised</span></div><div class="bar"><span style="width:100%"></span></div></div>`).join(""):"<p>No topics practised yet. Choose a chapter to get started.</p>";
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
$("startBtn").addEventListener("click",()=>openChapter(0));$("continueBtn").addEventListener("click",()=>openChapter(currentChapter));$("backDashboard").addEventListener("click",()=>showView("dashboard"));
$("hintBtn").addEventListener("click",()=>$("hintBox").classList.toggle("hidden"));$("answerBtn").addEventListener("click",showAnswer);$("nextBtn").addEventListener("click",()=>{if(!stats.topics.includes(currentTopic)){stats.topics.push(currentTopic);save();}newQuestion();});
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("resetProgress").addEventListener("click",()=>{if(confirm("Reset your practice statistics on this device?")){stats={opened:0,answers:0,topics:[]};save();renderProgress();$("streakCount").textContent=0;}});
renderChapters();$("streakCount").textContent=stats.answers;
