let img1 = document.getElementById("image");
let img2 = document.getElementById("imag");

let btn = document.getElementById("button");


btn.addEventListener('click', ()=>{

    let getimg1 = img1.getAttribute("src");
    let getimg2 = img2.getAttribute("src");
    
      img1.setAttribute("src",getimg2);
         img2.setAttribute("src",getimg1);
    
    // while(h>0){

    //      img1.setAttribute("src",getimg2);
    //      img2.setAttribute("src",getimg1);
    //     h++;
    // }


})