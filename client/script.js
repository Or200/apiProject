const mainElement = document.getElementById("main");

const url =
  "https://gnews.io/api/v4/top-headlines?category=general&lang=he&country=il&max=10&apikey=f1ba5fa2559aeb874687105308018027";

async function getNews() {
  // const res = await fetch(url);
  // const data = await res.json();

  // localStorage.setItem("my-data", JSON.stringify(data))
  let data = JSON.parse(localStorage.getItem("my-data"));

  mainElement.innerHTML = "";

  data.articles.forEach((news) => {
    mainElement.innerHTML += `
      <div class="card" onclick="displayPage(this)" id="${news.id}">
      <div class="details">
        <img class="detailsImg" src="${news.image}" alt="cat" />
        <div>
          <p id="other">משה כהן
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

const oneNew = document.getElementById("oneNews");

async function displayPage(item) {
  let data = JSON.parse(localStorage.getItem("my-data"));
  data.articles.forEach((element) => {
    if (element.id === item.id) {
      main.style.display = "none";
      console.log(element);
      console.log();

      oneNew.innerHTML = `
      <div class="newsPage">
      <h1>${element.title}</h1>
      <img src="${element.image}" alt="">
      <p>${element.description}</p>
      <p>${element.content.repeat(20)}</p>
    </div>
      `;
    }
  });
}

function createStory() {
  const main = document.getElementById("main");
  main.innerHTML = `
        <div class="create-story-container">
            <h2>Create a new article</h2>
            <form id="news-form">
                <input type="text" id="title" placeholder="title" required>
                <textarea id="description" placeholder="Short description"></textarea>
                <label>Upload a photo:</label>
                <input type="file" id="image-file" accept="image/*">
                </form>
                <button onclick="saveNewStory()">Publish</button>
        </div>
    `;

  // document
  //   .getElementById("news-form")
  //   .addEventListener("submit", handleFormSubmit);
}


function saveNewStory(klum) {
  const newStory = {
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    // image:
    //   klum ||
    //   "./img/ddd.jpg",
    publishedAt: new Date().toISOString(),
    id: Date.now().toString(),
  };
console.log();

  const existingData = JSON.parse(localStorage.getItem("my-data")) || {
    articles: [],
  };
  existingData.articles.unshift(newStory);
  localStorage.setItem("my-data", JSON.stringify(existingData));

  alert("The story was successfully published!");
  fetchNews();
}

function addNews() {
  mainElement.innerHTML += `
  <div class="card" onclick="displayPage(this)" id="${news.id}">
  <div class="details">
  <img class="detailsImg" src="" alt="cat" />
  <div>
  <p id="other">משה כהן
  </p>
  <h1 id="detailsTitle">aaaaa</h1>
  </div>
  </div>
  <p id="description">${news.description}
  </p>
  </div>
  `;
  getNews();
}


async function uploadImg() {
  const preview = document.querySelector("img");
  const fileInput = document.querySelector("input[type=file]");

  fileInput.addEventListener("change", previewFile);

  function previewFile() {
    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.addEventListener("load", () => {
      preview.src = reader.result
    });

    if (file) {
      reader.readAsDataURL(file);
    }
  }
}

getNews();
