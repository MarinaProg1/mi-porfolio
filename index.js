document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.querySelector(".toggle-btn");
    const navList = document.querySelector(".nav-list");
    const navLinks = document.querySelectorAll(".nav-list a"); // todos los links del menú
    const year = document.getElementById("year");

    const form = document.querySelector(".form");
    const modal = document.getElementById("modal-confirmacion");

    if(year){
      year.textContent = new Date().getFullYear().toString();
    }

    // Función para cerrar el menú
    const closeMenu = () => {
        navList.classList.remove("active");
        toggleBtn.innerHTML = "&#9776;"; // ☰
        toggleBtn.setAttribute("aria-label", "Abrir menú");
    };

    // Abrir/cerrar con el botón
    toggleBtn.addEventListener("click", () => {
        navList.classList.toggle("active");

        if (navList.classList.contains("active")) {
            toggleBtn.innerHTML = "&times;"; // X
            toggleBtn.setAttribute("aria-label", "Cerrar menú");
        } else {
            toggleBtn.innerHTML = "&#9776;"; // ☰
            toggleBtn.setAttribute("aria-label", "Abrir menú");
        }
    });

    // Cerrar cuando hago click en un enlace
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            closeMenu();
        });
    });

     
    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const submitButton = form.querySelector('input[type="submit"]');
        submitButton.disabled = true;
        submitButton.value = "Enviando...";

        try {
            const res = await fetch(form.action, {
                method: "POST",
                headers: {
                    Accept: "application/json"
                },
                body: new FormData(form)
            });

            let data = null;
            try {
                data = await res.json();
            } catch {
                data = null;
            }

            if (!res.ok || (data && data.success === false)) {
                throw new Error("El servicio de correo rechazó el mensaje.");
            }

            modal.classList.remove("oculto");

            setTimeout(() => {
                modal.classList.add("oculto");
                form.reset();
            }, 3000);
        } catch (error) {
            alert("No se pudo enviar el mensaje. Por favor, intentá nuevamente.");
            console.error("Error al enviar el formulario:", error);
        } finally {
            submitButton.disabled = false;
            submitButton.value = "Enviar";
        }
    });
});
