// ==== Модальне вікно ====
const openBtn = document.getElementById("openModalBtn") as HTMLButtonElement;
const modal = document.getElementById("modal") as HTMLDivElement;
const closeBtn = document.getElementById("closeModalBtn") as HTMLSpanElement;

openBtn.addEventListener("click", () => {
    modal.style.display = "block";
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e: MouseEvent) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});

// ==== Scroll to top ====
const toTop = document.getElementById("toTop") as HTMLDivElement;

if (toTop) { // перевірка на null
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            toTop.classList.add("visible");
        } else {
            toTop.classList.remove("visible");
        }
    });

    toTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ==== Fetch даних з API ====
interface Post {
    title: string;
    body: string;
}

async function loadPosts(): Promise<void> {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts: Post[] = await response.json();

    const container = document.getElementById("posts") as HTMLDivElement;

    posts.slice(0, 5).forEach(post => {
        const div = document.createElement("div");
        div.className = "post";
        div.innerHTML = `<h3>${post.title}</h3><p>${post.body}</p>`;
        container.appendChild(div);
    });
}

loadPosts();
