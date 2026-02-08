const url =
  "https://gnews.io/api/v4/top-headlines?category=general&lang=he&country=il&max=10&apikey=86f2dd531eda047acc1ca3a67a53caec";

async function getNews() {
  const res = await fetch(url);
  const data = await res.json();
  
  data.articles.forEach(news => {
    console.log(data.articles.length);
    
    console.log(news);
    
      document.getElementById("main").innerHTML += ```
      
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

      ```
  });

}

getNews()
