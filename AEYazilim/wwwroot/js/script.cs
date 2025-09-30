namespace AEYazilim.wwwroot.js
{
    public class script
    {
        let index = 0;
        const slides = document.getElementById("slides");
        const dots = document.querySelectorAll(".dot");
        const totalSlides = dots.length;

        function showSlide(i)
        {
            index = (i + totalSlides) % totalSlides;
            slides.style.transform = `translateX(-${ index * 100}%)`;
            dots.forEach(dot => dot.classList.remove("active"));
            dots[index].classList.add("active");
        }

        function moveSlide(step)
        {
            showSlide(index + step);
        }

        function currentSlide(i)
        {
            showSlide(i);
        }

        // Otomatik kaydırma
        setInterval(() => {
            moveSlide(1);
        }, 5000);
        // Matrix efekt
const canvas = document.getElementById("matrixCanvas");
        const ctx = canvas.getContext("2d");

        canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "01<>[]{}#$%&*/=+-|".split("");
        const fontSize = 16;
        const columns = canvas.width / fontSize;
        const drops = [];

for (let x = 0; x<columns; x++) {
    drops[x] = 1;
}

function drawMatrix()
        {
            ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#0f0"; // yeşil kod
            ctx.font = fontSize + "px monospace";

            for (let i = 0; i < drops.length; i++)
            {
                const text = letters[Math.floor(Math.random() * letters.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975)
                {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        setInterval(drawMatrix, 35);

// Responsive: ekran yeniden boyutlandığında canvas güncelle
window.addEventListener("resize", () => {
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;
});

    }
}
