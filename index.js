const img = document.getElementById("pp");

const fetchData = async () => {
  const response = await fetch("https://fakestoreapi.com/products");
  const data = await response.json();
  console.log(data);
  data.forEach((i) => {
    const imgsrc = i.image;
    const price = i.price;
    const count = i.rating.count;
    const dicr = i.title;
    img.innerHTML += 
        `<img src="${imgsrc}" alt="">
        <p>$ ${price} </p>
        <p><br/>${count} </p>
        <p> ${dicr} </p>`;
  });
};

fetchData();
