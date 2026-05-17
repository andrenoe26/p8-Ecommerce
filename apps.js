let product = [

{
    title : "Air Force",
    price : 199,
    colors : [
        {
            code : "black",
            img : "sho3.png",
        },
        {
            code : "darkblue",
            img : "shoe2.png",
        }
    ]
},
{
    title : "JORDAN",
    price : 149,
    colors : [
        {
            code : "sho3.png",
            img : "sho3.png",
        },
        {
            code : "green",
            img : "shoe2.png",
        }
    ]
},
{
    title : "BLAZER",
    price : 99,
    colors : [
        {
            code : "purple",
            img : "sho3.png",
        },
        {
            code : "lightblue",
            img : "shoe2.png",
        }
    ]
},
{
    title : "CRATER",
    price : 100,
    colors : [
        {
            code : "black",
            img : "sho3.png",
        },
        {
            code : "lightblue",
            img : "shoe2.png",
        }
    ]
},
{
    title : "HIPPIE",
    price : 70,
    colors : [
        {
            code : "black",
            img : "sho3.png",
        },
        {
            code : "red",
            img : "shoe2.png",
        }
    ]
}

]

let choosenProduct = product[0]


const wrapper = document.querySelector(".sliderwrapper")
const menuitems = document.querySelectorAll(".menuitem")
const prdctimg = document.querySelector(".prdct_img")
const prdctText = document.querySelector(".productitle")
const prdctPrice = document.querySelector(".productprice")
const prdctColors = document.querySelectorAll(".color")
const prdctSizes = document.querySelectorAll(".size")



menuitems.forEach((items,index) =>{
    // change de current slide
    items.addEventListener("click",()=>{
       wrapper.style.transform = `translate(${-100 * index}vw)`

    // change de choosen product
    let choosenProduct = product[index] // change the idx each time i click on any item //the product indx and item indx ar connected
    prdctText.textContent = choosenProduct.title
    prdctPrice.textContent = " $ "+choosenProduct.price

    prdctColors.forEach((color,index)=>{
        color.style.backgroundColor = choosenProduct.colors[index].code
    
         
 
    })
    })
});

prdctColors.forEach((color,index)=>{

          color.addEventListener("click",()=>{
          prdctimg.src = choosenProduct.colors[index].img
       
          
       })
      
   
})

prdctSizes.forEach((size,index)=>{
          
 size.addEventListener("click",()=>{

          prdctSizes.forEach((size)=>{
             size.style.backgroundColor = "white"
             size.style.color = "black"
          })
          
          size.style.backgroundColor = "black"
          size.style.color = "white"
          
          
       })
          
      
})


// ouverture et fermeture du payment form

let paybut = document.querySelector(".productbtn")
let paymentPopup = document.querySelector(".payment")

function openPopup(){
  paymentPopup.classList.add("classPopup")
}

function closePopup(){
  paymentPopup.classList.remove("classPopup")
}


function click() {
    paybut.addEventListener("click",()=>{
    openPopup()
})

  document.querySelector(".close").addEventListener("click",(event)=>{
   closePopup()
  })
}

click()
