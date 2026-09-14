let items = [
    {
        name: "about me",
        html: document.getElementById("aboutHTML")
    },
    {
        name: "hobbies",
        html: document.getElementById("hobbyHTML")
    },
    {
        name: "taste",
        html: document.getElementById("tasteHTML")
    }
]

function loadhtml(html, container) {
    container.innerHTML = html;
    container.querySelectorAll('script').forEach(ogs => {
        const news = document.createElement('script');
        [...ogs.attributes].forEach(a => news.setAttribute(a.name, a.value));
        if (!ogs.src) news.textContent = ogs.textContent;
        ogs.replaceWith(news);
    });

    const navbar = document.createElement("div");
    navbar.classList = "content";
    navbar.id = "aboutNavbar";
    container.append(navbar);
    generateNav();
}

function generateNav() {
    items.forEach(element => {
        const newspan = document.createElement("span");
        newspan.textContent = element.name;
        newspan.tabIndex = 0;
        newspan.addEventListener('click', () => loadhtml(element.html.innerHTML, content));
        newspan.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                newspan.click();
            }
        });
        document.getElementById("aboutNavbar").append(newspan)
    });
}