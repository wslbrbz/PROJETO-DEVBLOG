document.addEventListener("DOMContentLoaded", function() {
    
    // --- EFEITO 1: Menu Hamburguer Responsivo ---
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function() {
            navMenu.classList.toggle("active");
        });
    }

    // --- EFEITO 2: Botão Voltar ao Topo ---
    // Cria o botão dinamicamente via JS
    const backToTopBtn = document.createElement("button");
    backToTopBtn.innerHTML = "↑";
    backToTopBtn.setAttribute("id", "backToTop");
    document.body.appendChild(backToTopBtn);

    // Estilo básico rápido para o botão sumir/aparecer
    Object.assign(backToTopBtn.style, {
        position: 'fixed', bottom: '20px', right: '20px',
        display: 'none', padding: '10px 15px', fontSize: '18px',
        backgroundColor: '#00adb5', color: '#fff', border: 'none',
        borderRadius: '5px', cursor: 'pointer', zIndex: '1000'
    });

    window.addEventListener("scroll", function() {
        if (window.scrollY > 300) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
    });

    backToTopBtn.addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- REQUISITO: Validação do Formulário de Contato ---
    const formContato = document.getElementById("formContato");
    
    if (formContato) {
        formContato.addEventListener("submit", function(event) {
            event.preventDefault(); // Impede o envio padrão para validar
            
            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const mensagem = document.getElementById("mensagem").value.trim();
            
            if (nome === "" || email === "" || mensagem === "") {
                alert("Por favor, preencha todos os campos obrigatórios.");
                return;
            }
            
            // Validação de email simples com Regex
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert("Por favor, insira um e-mail válido.");
                return;
            }
            
            alert("Mensagem enviada com sucesso! (Simulação)");
            formContato.reset();
        });
    }
});