function showMessage() {

  let message = document.getElementById('message');
  message.style.display = 'block';

  message.scrollIntoView({ behavior: 'smooth' });

  launchHearts();

}

function launchHearts() {

  let hearts = ['💞', '❤️', '💕', '💗', '💓', '💖', '💝'];

  for (let i = 0; i < 30; i++) {

    setTimeout(function() {

      let heart = document.createElement('div');
      heart.classList.add('heart');
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.style.left = Math.random() * 100 + 'vw';
      heart.style.top = Math.random() * 50 + 30 + 'vh';
      document.body.appendChild(heart);

      setTimeout(function() {
        heart.remove();
      }, 3000);

    }, i * 100);

  }

}