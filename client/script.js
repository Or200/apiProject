const url =
  "https://gnews.io/api/v4/top-headlines?category=general&lang=he&country=il&max=10&apikey=f1ba5fa2559aeb874687105308018027";

async function getNews() {
  const mainElement = document.getElementById("main");

  // const res = await fetch(url);
  // const data = await res.json();

  // localStorage.setItem("my-data", JSON.stringify(data))
  let data = JSON.parse(localStorage.getItem("my-data"))

  mainElement.innerHTML = "";

  data.articles.forEach((news) => {
    mainElement.innerHTML += `
      
      <div class="card" onclick="displayPage(this)" id="${news.id}">
      <div class="details">
        <img class="detailsImg" src="${news.image}" alt="cat" />
        <div>
          <p id="other">יוסי חיוסי
          </p>
          <h1 id="detailsTitle">${news.title}</h1>
        </div>
      </div>
      <p id="description">${news.description}
      </p>
     
    </div>
      `;
  });
}

const oneNew = document.getElementById('oneNews')

async function displayPage(item) {
  
  let data = JSON.parse(localStorage.getItem("my-data"))
  data.articles.forEach(element => {
   
    
    if(element.id === item.id) {
      main.style.display = "none"
      console.log(element);
      


      oneNew.innerHTML = JSON.parse(element)
    }
  });
  

}

getNews();
