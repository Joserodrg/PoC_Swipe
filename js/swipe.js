const candidates = [
    { id: 1, name: 'Ana', status: null },
    { id: 2, name: 'Luis', status: null },
    { id: 3, name: 'Marta', status: null }
  ];

  const container = document.getElementById('card-container');

  candidates.forEach(candidate => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerText = candidate.name;
    card.dataset.id = candidate.id;
    container.appendChild(card);

    let startX = 0;

    card.addEventListener('mousedown', e => {
      startX = e.clientX;
      card.style.transition = 'none';
    });

    card.addEventListener('mouseup', e => {
      const diffX = e.clientX - startX;
      card.style.transition = 'transform 0.3s ease, opacity 0.3s ease';

      if (diffX > 100) {
        swipe(candidate.id, 'right', card);
      } else if (diffX < -100) {
        swipe(candidate.id, 'left', card);
      } else {
        card.style.transform = 'translateX(0)';
      }
    });

    card.addEventListener('mousemove', e => {
      if (e.buttons === 1) {
        const diffX = e.clientX - startX;
        card.style.transform = `translateX(${diffX}px) rotate(${diffX / 10}deg)`;
      }
    });
  });

  function swipe(id, direction, card) {
    const candidate = candidates.find(c => c.id == id);
    candidate.status = direction === 'right' ? 'liked' : 'disliked';
    card.style.transform = `translateX(${direction === 'right' ? 500 : -500}px) rotate(${direction === 'right' ? 30 : -30}deg)`;
    card.style.opacity = '0';

    setTimeout(() => {
      card.classList.add('hidden');
      console.log(candidates);
    }, 300);
  }