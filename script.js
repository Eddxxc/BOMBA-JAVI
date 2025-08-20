// Arreglo con tus mensajes de amor personalizados
const loveMessages = [
    "Mi amor",
    "Uff mío mío 🥵",
    "Cada día me enamoro más de ti. ✨",
    "ricoo eso lindo. 🫦",
    "Mi papi chulo Javi. 💑",
    "Gracias por existir, mi amor. 😘",
    "Mi corazón es tuyo pechocho. 💞",
    "Bombón 🔥",
    "Baboso"
];

const body = document.body;

body.addEventListener('click', (event) => {
    // Selecciona un mensaje de amor aleatorio
    const randomIndex = Math.floor(Math.random() * loveMessages.length);
    const messageText = loveMessages[randomIndex];

    // Crea un nuevo elemento de div
    const loveBomb = document.createElement('div');
    loveBomb.className = 'love-bomb';

    // Agrega el mensaje de texto al div
    const loveText = document.createElement('span');
    loveText.className = 'love-text';
    loveText.textContent = messageText;
    loveBomb.appendChild(loveText);

    // Posiciona el div donde se hizo clic
    loveBomb.style.left = `${event.clientX}px`;
    loveBomb.style.top = `${event.clientY}px`;

    // Agrega el div al cuerpo de la página
    body.appendChild(loveBomb);

    // Elimina el div después de la animación
    loveBomb.addEventListener('animationend', () => {
        loveBomb.remove();
    });
});