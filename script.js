const pages = {
    inicio: `
        <section class="hero">
            <div class="hero-content">
                <h1>Bem-vindo aos Voluntários</h1>
                <p>Transformando vidas através da solidariedade.</p>
            </div>
        </section>

        <section class="content-section">
            <h2>Nossa Missão</h2>
            <p>Promover o apoio humanitário e conectar voluntários a oportunidades reais de impacto.</p>
        </section>
    `,

    projetos: `
        <section class="hero hero-projetos">
            <div class="hero-content">
                <h1>Projetos Sociais</h1>
                <p>Conheça nossas ações e como você pode fazer parte.</p>
            </div>
        </section>

        <section class="content-section">
            <h2>Nossos Projetos</h2>
            <ul>
                <li>Distribuição de alimentos</li>
                <li>Apoio educacional</li>
                <li>Ações de saúde comunitária</li>
                <li>Apoio administrativo</li>
            </ul>
        </section>
    `,

    cadastro: `
        <section class="hero hero-cadastro">
            <div class="hero-content">
                <h1>Cadastre-se como Voluntário</h1>
                <p>Junte-se a nós e transforme vidas.</p>
            </div>
        </section>

        <section class="signup-section">
            <h2>Cadastro de Voluntários</h2>

            <div class="success-message" id="successMessage" style="display:none;">
                ✅ Cadastro enviado com sucesso!
            </div>

            <form id="volunteerForm">
                <fieldset>
                    <legend>Dados Pessoais</legend>
                    <div class="form-group">
                        <label for="nome">Nome *</label>
                        <input type="text" id="nome" required>
                    </div>

                    <div class="form-group">
                        <label for="email">E-mail *</label>
                        <input type="email" id="email" required>
                    </div>

                    <div class="form-group">
                        <label for="telefone">Telefone *</label>
                        <input type="tel" id="telefone" required>
                    </div>
                </fieldset>

                <button type="submit" class="btn-primary">Enviar Cadastro</button>
            </form>
        </section>
    `
};


function loadPage() {
    const hash = location.hash.replace("#", "") || "inicio";
    const app = document.getElementById("app");

    app.innerHTML = pages[hash] || pages.inicio;

   
    if (hash === "cadastro") {
        const form = document.getElementById("volunteerForm");
        const msg = document.getElementById("successMessage");

        form?.addEventListener("submit", (e) => {
            e.preventDefault();
            msg.style.display = "block";
            form.reset();
        });
    }

    
    updateActiveLink(hash);
}


function updateActiveLink(active) {
    document.querySelectorAll("nav a").forEach(link => {
        const linkHash = link.getAttribute("href").replace("#", "");
        link.classList.toggle("active", linkHash === active);
    });
}


function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("open");
}


window.addEventListener("load", loadPage);
window.addEventListener("hashchange", loadPage);
