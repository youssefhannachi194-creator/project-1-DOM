
// select html elements 

let likes = Array.from(document.querySelectorAll(".fa-heart"))

let deleteBtns = Array.from(document.querySelectorAll(".fa-trash"))

let cards = Array.from(document.querySelectorAll(".cards"))

let plus = Array.from(document.querySelectorAll(".fa-circle-plus"))

let minus = Array.from(document.querySelectorAll("fa-circle-minus"));

//like 


for(let like of likes ) {
    like.addEventListener("click", function(){
        if (like.style.color != "red"){
            like.style.color = "red"
        } else {
            like.style.color = "#212529";
        }
    })
}


//delete 


for(let i in deleteBtns) {
    deleteBtns[i].addEventListener("click" , function(){
        let result = confirm("are you sure you want to delete this product")
        if(result) {
            cards[i].remove();
            totalPrice();
        }
    })
}

//plus 

for (let plus of plusBtns) {
    plus.addEventListener("click", function(){
    plus.previousElementSibling.innerHTML = 
    Number(plus.previousElementSibling.innerHTML) +1 ;
    totalPrice();
    })
        
}

//minus

for (let minus of minusBtns) {
    minus.addEventListener("click", function(){
        if(number(minus.nextElementSibling.innerHTML) >0 ) {
            minus.nextElementSibling.innerHTML = 
            Number(minus.nextElementSibling.innerHTML) -1 ;
            totalPrice();
        }
    })
}

//total price function 

function totalPrice () {
    let quantities = Array.from(document.querySelectorAll(".quantity"))

    let unitPrices = Array.from(document.querySelectorAll("unitPrices"))

    let sum = 0 ; 

    for (let i=0; i<quantities.length; i++ ) {
        sum+=quantities[i].innerHTML * unitPrices[i].innerHTML
    }
    document.getElementById("totalPrice").innerHTML = sum
}

