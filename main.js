








async function kareem() {
  try {
     const respons = await fetch("https://newsapi.org/v2/everything?q=apple&from=2025-11-26&to=2025-11-26&sortBy=popularity&apiKey=18af62b2884d4fe2aa1d70d59ec091b0")
     const data = await respons.json()
     const products = data.articles;


const continur = document.getElementById("products")

products.forEach(product => {
  const item = document.createElement("div")
  item.innerHTML =`
<img src="${product.urlToImage}" alt="" class="imge">
<h3 class="title">${product.title}</h3>
<hr>
<p class="description">${product.description}</p>
<h6 class="author">${product.author}</h6>
  `;

continur.appendChild(item)
});

  } catch (error) {
  const massdgeError = document.getElementById("error")
  const ErrorMasdge = document.createElement("div")
  ErrorMasdge.classList.add("error-box")
  ErrorMasdge.innerHTML = `
  <h2 class="Error">There is a problem</h2>
  <hr>
  <h5 class="description-error">${error}</P>
  `
massdgeError.appendChild(ErrorMasdge)

  }
}
kareem()