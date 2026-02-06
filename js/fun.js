let questions = [
    "start missing first",
    "fall asleep on call",
    "overthink everything",
    "send random love messages",
    "plan the future",
    "get emotional"
    ];
    
    let index = 0;
    
    document.getElementById("question").innerText = questions[index];
    
    function vote(name){
    document.getElementById("result").innerText =
    name + " 😌";
    
    index++;
    if(index>=questions.length) index=0;
    
    setTimeout(()=>{
    document.getElementById("question").innerText = questions[index];
    document.getElementById("result").innerText="";
    },1200);
    }