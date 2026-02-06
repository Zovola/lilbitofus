function formatTime(ms){
    const totalSeconds = Math.floor(ms / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return ${days}d ${hours}h ${minutes}m ${seconds}s;
  }
  
  function updateCountdowns(){
    const now = new Date().getTime();
  
    const meet = new Date("2025-07-09T00:00:00").getTime();
    const love = new Date("2023-06-05T00:00:00").getTime();
    const valentine = new Date("2026-02-14T00:00:00").getTime();
  
    if(document.getElementById("meet"))
      document.getElementById("meet").innerHTML = formatTime(now - meet);
  
    if(document.getElementById("love"))
      document.getElementById("love").innerHTML = formatTime(now - love);
  
    if(document.getElementById("valentine"))
      document.getElementById("valentine").innerHTML = formatTime(valentine - now);
  }
  
  setInterval(updateCountdowns,1000);
  updateCountdowns();
  
  const questions=[
  "Who falls asleep first?",
  "Who says sorry first?",
  "Who gets more emotional?",
  "Who misses the other more?",
  "Who plans the future more?"
  ];
  
  let qIndex=0;
  const qBox=document.getElementById("question");
  if(qBox) qBox.innerText=questions[qIndex];
  
  function vote(name){
  document.getElementById("result").innerText=Definitely ${name} 💕;
  qIndex=(qIndex+1)%questions.length;
  setTimeout(()=>{
  document.getElementById("result").innerText="";
  qBox.innerText=questions[qIndex];
  },1500);
  }