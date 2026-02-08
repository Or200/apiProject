const url =
  "https://gnews.io/api/v4/top-headlines?category=general&lang=he&country=il&max=10&apikey=a1bea34795fc287b552c1e060c632210";

async function getNews() {
  const mainElement = document.getElementById("main");

  const res = await fetch(url);
  const data = await res.json();

  mainElement.innerHTML = "";

  data.articles.forEach((news) => {
    console.log(data.articles.length);

    console.log(news);

    mainElement.innerHTML += `
      
      <div class="card">
      <div class="details">
        <img class="detailsImg" src="${news.image}" alt="cat" />
        <div>
          <p id="other">יוסי חיוסי
          </p>
          <h1 id="detailsTitle">${news.title}</h1>
        </div>
      </div>
      <p id="contant">${news.description}
      </p>
    </div>

      `;
  });
}

async function displayPage() {
  document.getElementById("");
}

// function changeColor() {
//   document.getElementById("card1").classList.add("aaa");
//   console.log(1111);
// }

getNews();
