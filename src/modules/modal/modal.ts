export function initModal(): void {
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
}
