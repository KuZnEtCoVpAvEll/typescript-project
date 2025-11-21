import { Post } from "../../types/postTypes";

export async function loadPosts(): Promise<void> {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts: Post[] = await response.json();

    const container = document.getElementById("posts") as HTMLDivElement;

    posts.slice(0, 5).forEach((post: Post) => {
        const div = document.createElement("div");
        div.className = "post";
        div.innerHTML = `<h3>${post.title}</h3><p>${post.body}</p>`;
        container.appendChild(div);
    });
}