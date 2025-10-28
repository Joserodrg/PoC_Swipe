const candidates = [
  {
    id: 1,
    name: "Ana",
    bio: "Gamer casual",
    playstyle: "Casual",
    profile_picture_url: "https://placehold.co/400",
    status: null,
  },
  {
    id: 2,
    name: "Luis",
    bio: "Competitivo y estratégico",
    playstyle: "Competitivo",
    profile_picture_url: "https://placehold.co/400",
    status: null,
  },
  {
    id: 3,
    name: "Marta",
    bio: "Colaborativa y divertida",
    playstyle: "Colaborativo",
    profile_picture_url: "https://placehold.co/400",
    status: null,
  },
];

const container = document.getElementById("card-container");

candidates.forEach((candidate) => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.id = candidate.id;

  card.innerHTML = `
    <div class="label add">Agregar</div>
    <div class="label skip">Pasar</div>
    <img src="${candidate.profile_picture_url}" alt="${candidate.name}">
    <h2>${candidate.name}</h2>
    <p>${candidate.bio}</p>
    <span>${candidate.playstyle}</span>
  `;

  container.appendChild(card);

  const addLabel = card.querySelector(".add");
  const skipLabel = card.querySelector(".skip");

  let startX = 0;
  let isDragging = false;

  card.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
    isDragging = true;
    card.style.transition = "none";
    card.setPointerCapture(e.pointerId);
  });

  card.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const diffX = e.clientX - startX;
    card.style.transform = `translateX(${diffX}px) rotate(${diffX / 10}deg)`;

    // Opacidad proporcional
    addLabel.style.opacity = diffX > 0 ? Math.min(diffX / 100, 1) : 0;
    skipLabel.style.opacity = diffX < 0 ? Math.min(-diffX / 100, 1) : 0;
  });

  card.addEventListener("pointerup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    const diffX = e.clientX - startX;
    card.style.transition = "transform 0.3s ease, opacity 0.3s ease";

    if (diffX > 100) swipe(candidate.id, "add", card);
    else if (diffX < -100) swipe(candidate.id, "skip", card);
    else {
      card.style.transform = "translateX(0)";
      addLabel.style.opacity = 0;
      skipLabel.style.opacity = 0;
    }
  });
});

function swipe(id, action, card) {
  const candidate = candidates.find((c) => c.id == id);
  candidate.status = action;

  card.style.transform = `translateX(${
    action === "add" ? 500 : -500
  }px) rotate(${action === "add" ? 20 : -20}deg)`;
  card.style.opacity = "0";

  setTimeout(() => {
    card.classList.add("hidden");
    console.log(candidates);
  }, 300);
}
