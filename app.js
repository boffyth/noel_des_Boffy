function createConfetti() {
    const container =
        document.querySelector(
            ".confetti-container"
        );

    const colors = [
        "#FFD700",
        "#FF4D4D",
        "#FFFFFF",
        "#FF69B4"
    ];

    for (let i = 0; i < 50; i++) {
        const c =
            document.createElement("div");

        c.className = "confetti";

        c.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];

        c.style.left =
            (180 + Math.random() * 60) + "px";

        c.style.top = "120px";

        c.style.setProperty(
            "--x",
            (Math.random() * 500 - 250) + "px"
        );

        c.style.animationDelay =
            (Math.random() * 0.6) + "s";

        container.appendChild(c);
    }
}

function melanger(tableau) {
    for (let i = tableau.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tableau[i], tableau[j]] = [tableau[j], tableau[i]];
    }
    return tableau;
}

function encoder(objet) {
    return btoa(JSON.stringify(objet));
}

function decoder(texte) {
    return JSON.parse(atob(texte));
}

function genererTirage() {

    const participants = document
        .getElementById("participants")
        .value
        .split("\n")
        .map(x => x.trim())
        .filter(Boolean);

    if (participants.length < 2) {
        alert("Il faut au moins 2 participants.");
        return;
    }

    let destinataires = [];
    let valide = false;

    for (let essai = 0; essai < 1000; essai++) {

        destinataires = melanger([...participants]);

        valide = true;

        for (let i = 0; i < participants.length; i++) {

            if (participants[i] === destinataires[i]) {
                valide = false;
                break;
            }
        }

        if (valide) {
            break;
        }
    }

    let html = "<h2>🎁 QR Codes et liens personnels</h2>";

    for (let i = 0; i < participants.length; i++) {

        const payload = {
            giver: participants[i],
            receiver: destinataires[i]
        };

        const token = encoder(payload);

        const url =
            location.origin +
            location.pathname +
            "?data=" +
            encodeURIComponent(token);

        const qrUrl =
            "https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=" +
            encodeURIComponent(url);

        html += `
            <div class="link-box">

                <h3>${participants[i]}</h3>

                <img
                    class="qr-image"
                    src="${qrUrl}"
                    alt="QR Code">

                <p>
                    <a
                        href="${url}"
                        target="_blank">
                        🎁 Ouvrir le lien
                    </a>
                </p>

                <details>
                    <summary>
                        Afficher le lien
                    </summary>

                    <small>
                        ${url}
                    </small>
                </details>

            </div>
        `;
    }

    document.getElementById("links").innerHTML = html;
}

document
    .getElementById("btnGenerate")
    .addEventListener(
        "click",
        genererTirage
    );

(function () {

    const data =
        new URLSearchParams(
            window.location.search
        ).get("data");

    if (!data) {
        return;
    }

    const resultat =
        decoder(data);

    document
        .getElementById("generator")
        .style.display = "none";

    const secret =
        document.getElementById(
            "secret"
        );

    secret.classList.remove(
        "hidden"
    );

    secret.innerHTML = `
        <div class="envelope-container">

            <div
                class="envelope"
                id="envelope">

                <div
                    class="envelope-back">
                </div>

                <div
                    class="letter">

                    <h2>
                        🎁 Bonjour ${resultat.giver}
                    </h2>

                    <p>
                        Tu dois offrir un cadeau à :
                    </p>

                    <h1
                        class="receiver-name">

                        ${resultat.receiver}

                    </h1>

                </div>

                <div class="confetti-container"></div>
                
                <div
                    class="envelope-front">
                </div>

                <div
                    class="envelope-flap">
                </div>

            </div>

        </div>
    `;

    setTimeout(function () {

        document
            .getElementById(
                "envelope"
            )
            .classList.add(
                "opened"
            );
        createConfetti();
    }, 1000);

})();
