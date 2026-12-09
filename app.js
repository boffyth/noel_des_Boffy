function createConfetti() {

    const colors = [
        "#FFD700",
        "#FF4D4D",
        "#FF69B4",
        "#00CFFF",
        "#7CFC00",
        "#FFFFFF",
        "#FF8C00",
        "#9370DB"
    ];

    for (let i = 0; i < 100; i++) {

        const confetti =
            document.createElement("div");

        confetti.className = "confetti";

        confetti.style.background =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];

        confetti.style.left =
            window.innerWidth / 2 + "px";

        confetti.style.top =
            window.innerHeight / 2 + "px";

        confetti.style.width =
            (6 + Math.random() * 10) + "px";

        confetti.style.height =
            (6 + Math.random() * 16) + "px";

        confetti.style.setProperty(
            "--x",
            (Math.random() * 2400 - 1200) + "px"
        );

        confetti.style.setProperty(
            "--y",
            (-Math.random() * 1400) + "px"
        );

        confetti.style.animationDelay =
            (Math.random() * 0.3) + "s";

        document.body.appendChild(
            confetti
        );

        setTimeout(() => {
            confetti.remove();
        }, 6000);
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

    const participants =
        document
            .getElementById("participants")
            .value
            .split("\n")
            .map(x => x.trim())
            .filter(Boolean);

    const familyLines =
        document
            .getElementById("families")
            .value
            .split("\n")
            .map(x => x.trim())
            .filter(Boolean);

    if (participants.length < 2) {

        alert(
            "Il faut au moins 2 participants."
        );

        return;
    }

    const groupes = [];

    familyLines.forEach(line => {

        groupes.push(

            line
                .split(",")
                .map(x => x.trim())
                .filter(Boolean)

        );

    });

    function memeFamille(a, b) {

        return groupes.some(groupe =>

            groupe.includes(a) &&
            groupe.includes(b)

        );

    }

    let destinataires = [];
    let valide = false;

    for (
        let essai = 0;
        essai < 50000;
        essai++
    ) {

        destinataires =
            melanger([...participants]);

        valide = true;

        for (
            let i = 0;
            i < participants.length;
            i++
        ) {

            const donneur =
                participants[i];

            const receveur =
                destinataires[i];

            if (
                donneur === receveur ||
                memeFamille(
                    donneur,
                    receveur
                )
            ) {

                valide = false;
                break;

            }

        }

        if (valide) {
            break;
        }

    }

    if (!valide) {

        alert(
            "Impossible de trouver un tirage valide avec ces groupes."
        );

        return;
    }

    let html =
        "<h2>🎁 QR Codes et liens personnels</h2>";

    for (
        let i = 0;
        i < participants.length;
        i++
    ) {

        const payload = {
            giver: participants[i],
            receiver: destinataires[i],
            instructions:
                document.getElementById(
                    "instructions"
                ).value
        };

        const token =
            encoder(payload);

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

                <h3>
                    ${participants[i]}
                </h3>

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

    document.getElementById(
        "links"
    ).innerHTML = html;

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

                    <div class="instructions-box">
                    
                        <h3>
                            📜 Consignes
                        </h3>
                    
                        <p>
                            ${
                                resultat.instructions
                                    .replace(/\n/g,"<br>")
                            }
                        </p>
                    
                    </div>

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
