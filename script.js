
const captions = [
    "Students rendering the prayer song at the inaugural ceremony of Literopia’26 - A Trail of Time.",
    "Chief Guest Dr. Meena Kandasamy, renowned writer and activist, at the inaugural ceremony of Literopia’26",
    "His Royal Highness Nawabzada Mohammed Asif Ali delivering the inaugural address at HITSMUN 2026",
    "His Royal Highness Nawabzada Mohammed Asif Ali interacting with the Organising Committee of HITSMUN 2026",
    "Faculty members and student organisers during Literopia’26 - A Trail of Time",
    "Chief Guest Dr. Meena Kandasamy with faculty members at Literopia’26",
    "Student performers showcasing their theatrical talent at Magnum Opus: Our Last Summer",
    "Distinguished guests, faculty members and organisers of Magnum Opus: Our Last Summer, 2026",
    "Dignitaries and faculty members at the Masquerade Theatre Event - Magnum Opus: Our Last Summer, 2026.",
    "Guest address at the Masquerade Theatre Event - Magnum Opus: Our Last Summer, 2026",
    "A vibrant musical theatre performance at Magnum Opus: Our Last Summer, 2026",
    "Dignitaries and faculty members at the inaugural ceremony of HITSMUN 2026",
    "A vibrant musical theatre performance at Magnum Opus: Our Last Summer",
    "Distinguished dignitaries, faculty members and delegates at the inaugural ceremony of HITSMUN 2025",
    "A warm welcome extended to the distinguished guests of HITSMUN 2025 at the HITS campus"
];

const gallery = document.getElementById("gallery");

captions.forEach((caption, index) => {
        if (index === 12) return;

    const item = document.createElement("div");
    item.className = "gallery-item";

    const img = document.createElement("img");
    img.alt = caption;
    img.style.visibility = "hidden";

    img.addEventListener("load", () => {
        img.style.visibility = "visible";
    });

    img.addEventListener("error", () => {
        img.style.visibility = "hidden";
    });

img.src = `images/image${index + 1}.jpeg`;
    const captionElement = document.createElement("div");
    captionElement.className = "caption";
    captionElement.textContent = caption;

    item.appendChild(img);
    item.appendChild(captionElement);

    gallery.appendChild(item);
});
