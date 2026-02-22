const img = document.getElementById("productsContainer");

const fetchData = async () => {


  if (!document.cookie) {
    location.assign("login.html")
  } 
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  console.log(data);
  data.forEach((i) => {
    const imgsrc = i.image;
    const price = i.price;
    const count = i.rating.count;
    const title = i.title;
    const rate = i.rating.rate;
    img.innerHTML +=
      
      `
      <div id="product-card">
      <div class="topInfo">
       <i class="fas fa-star"> ${rate}</i>
      <p> <i class="fas fa-user"></i>  ${count} </p>
      </div>
     
      <img src="${imgsrc}" alt="">
       <p> ${title.substring(0, 20)} </p>
      <div class="info">
      <p>$ ${price} </p>
       <button><i class="fas fa-shopping-cart"></i> Buy</button>
      
    
</div>
        
        
       
      </div>
      `
     
    
  });
};

fetchData();
