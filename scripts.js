const listt = document.querySelector("ul");
const buttonShowAll = document.querySelector(".show-all");
const buttonMapAll = document.querySelector(".map-all");
const buttonSumAll = document.querySelector(".sum-all");
const buttonFilterAll = document.querySelector(".filter-all");

let myLi = "";

function showAll(productsarray) {
  myLi = "";
  productsarray.forEach((products) => {
    myLi += `<li> 
                <img src= ${products.src} }>
                <p>${products.name}</p>
                <p class="item-price">R$ ${products.price},00</p>
            </li>`;
  });
  listt.innerHTML = myLi;
}

function mapAllItems() {
  const newPrice = menuOptions.map((product) => ({
    name: product.name,
    price: product.price * 0.9,
    vegan: product.vegan,
    src: product.src,
  }));
  showAll(newPrice);
}

function somAllItems() {
  const valueTotal = menuOptions.reduce((acc, curr) => acc + curr.price, 0);
  listt.innerHTML = `         <li> 
                <p>O valor total dos Itens é R$ ${valueTotal}</p>
            </li>
            `;
}


function filterAllItems() {
    const filterVegan = menuOptions.filter((product) => product.vegan===true);
    showAll(filterVegan);
}



buttonShowAll.addEventListener("click", () => showAll(menuOptions));
buttonMapAll.addEventListener("click", mapAllItems);
buttonSumAll.addEventListener("click", somAllItems);
buttonFilterAll.addEventListener("click", filterAllItems);
