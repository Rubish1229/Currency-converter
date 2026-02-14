const BASE_URL =
  "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/usd/inr.json";

let dropdowns=document.querySelectorAll(".dropdown select");
let btn=document.querySelector("form button");



for(let select of dropdowns){
    for(let currencyCode in countryList){
        let newOption=document.createElement("option");
        newOption.innerHTML=currencyCode;
        newOption.value=currencyCode;
        if(select.name==="from" && currencyCode==="USD"){
            newOption.selected="selected";
        }else if(select.name==="to" && currencyCode==="NPR"){
            newOption.selected="selected";
        }
        select.append(newOption);
    
    }

    select.addEventListener("change",(evt)=>{
        updateFlag(evt.target);
    })
}

const updateFlag=(element)=>{
    let currCode=element.value;
    console.log(currCode);

    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;

    let img=element.parentElement.querySelector("img");
    img.src=newSrc;

}

btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
    let amount=document.querySelector(".amount input");
    let amountValue=amount.value;
    console.log(amountValue);

    if(amountValue==""|| amountValue<1){
        amountValue=1;
        amount.value="1";
    }
})