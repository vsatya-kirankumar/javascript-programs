const API_URL = "https://dummyjson.com/posts";

const LIMIT = 5;
let skip = 0;
console.log("Script Loaded");

const container = document.getElementById("container");

// Keeps track of the latest batch
let lastHighlightedPosts = [];

async function fetchData() {
  try {
    const response = await fetch(`${API_URL}?limit=${LIMIT}&skip=${skip}`);
    const data = await response.json();

    if (!data.posts.length) {
      clearInterval(intervalId);
      return;
    }

    lastHighlightedPosts.forEach((post) => {
      post.classList.remove("highlight");
    });

    lastHighlightedPosts = [];

    data?.posts?.forEach((post) => {
      const postDiv = document.createElement("div");
      postDiv.className = "post highlight";

      postDiv.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body}</p>
      `;

      container.appendChild(postDiv);
      lastHighlightedPosts.push(postDiv);
    });

    skip += data.limit;
  } catch (error) {
    console.error("Error fetching posts:", error);
  }
}

// initial fetch
fetchData();

// Fetch every 5 seconds
const intervalId = setInterval(fetchData, 5000 * 12);
