let num = document.getElementById("input");
let btn = document.getElementById("check");

 btn.addEventListener('click', ()=>{

    let m = Number(num.value);
    let grade;
      
    if(m >= 80 ){

      grade= "A";
    }
    else if(m >= 70 && m<=80){

        grade = "B";
    }else if(m >=50 && m <70){


        grade = "C";
    }

    else if(m >=30 && m <50){

         grade = "D";
    }

    else{

         grade = "Fail";
    }

    
document.getElementById("display").innerHTML = grade;
}) ;



