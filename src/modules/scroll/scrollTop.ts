export function initScrollToTop(): void {
    const toTop = document.getElementById("toTop") as HTMLDivElement;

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
