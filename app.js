function melanger(tableau) {

    for (let i = tableau.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [tableau[i], tableau[j]] =
        [tableau[j], tableau[i]];
    }

    return tableau;
}

function encoder(objet) {

    return btoa(
        JSON.stringify(objet)
    );
}

function decoder(texte) {

    return JSON.parse(
        atob(texte)
    );
}

function genererTirage() {

    const texte =
        document
            .getElementById("participants")
            .value;

    const participants =
        texte
            .split("\n")
            .map(x => x.trim())
            .filter(x => x.length > 0);

    if (participants.length < 2) {

        alert(
            "Il faut au moins 2 participants."
        );

        return;
    }

    let destinataires = [];
    let valide = false;

    for (
        let tentative = 0;
        tentative < 1000;
        tentative++
    ) {

        destinataires =
            melanger(
                [...participants]
            );

        valide = true;

        for (
            let i = 0;
            i < participants.length;
            i++
        ) {

            if (
                participants[i] ===
                destinataires[i]
            ) {

                valide = false;
                break;
            }
        }

        if (valide) {
            break;
        }
    }

    let html =
        "<h2>🎁 QR Codes et liens personnels</h2>";

    for (
        let i = 0;
        i < participants.length;
        i++
    ) {

        const donnees = {
            giver: participants[i],
            receiver: destinataires[i]
        };

        const token =
            encoder(donnees);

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

    document
        .getElementById("links")
        .innerHTML = html;
}

document
    .getElementById(
        "btnGenerate"
    )
    .addEventListener(
        "click",
        genererTirage
    );

(function () {

    const params =
        new URLSearchParams(
            window.location.search
        );

    const data =
        params.get("data");

    if (!data) {
        return;
    }

    try {

        const resultat =
            decoder(data);

        document
            .getElementById(
                "generator"
            )
            .style.display = "none";

        const secret =
            document
                .getElementById(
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
                        class="envelope-flap">
                    </div>

                    <div
                        class="letter">

                        <h2>
                            🎁 Bonjour
                            ${resultat.giver}
                        </h2>

                        <p>
                            Tu dois offrir
                            un cadeau à :
                        </p>

                        <h1
                            class="receiver-name">
                            ${resultat.receiver}
                        </h1>

                    </div>

                </div>

                <button
                    id="openEnvelopeBtn">

                    ✨ Ouvrir l'enveloppe

                </button>

            </div>

        `;

        document
            .getElementById(
                "openEnvelopeBtn"
            )
            .addEventListener(
                "click",
                function () {

                    document
                        .getElementById(
                            "envelope"
                        )
                        .classList.add(
                            "opened"
                        );

                    this.style.display =
                        "none";
                }
            );

    }
    catch (e) {

        console.error(
            "Erreur décodage :",
            e
        );

    }

})();
