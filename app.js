function melanger(tableau) {

    for (let i = tableau.length - 1; i > 0; i--) {

        const j =
            Math.floor(
                Math.random() *
                (i + 1)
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

    const participants =
        document
            .getElementById(
                "participants"
            )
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

    let destinataires = [];
    let valide = false;

    for (
        let n = 0;
        n < 1000;
        n++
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

        const url =
            location.origin +
            location.pathname +
            "?data=" +
            encodeURIComponent(
                encoder({
                    giver:
                        participants[i],
                    receiver:
                        destinataires[i]
                })
            );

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
                    target="_blank"
                    href="${url}">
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

        </div>`;
    }

    document
        .getElementById("links")
        .innerHTML =
        html;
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

    const data =
        new URLSearchParams(
            location.search
        ).get("data");

    if (!data) {
        return;
    }

    const resultat =
        decoder(data);

    document
        .getElementById(
            "generator"
        )
        .style.display =
        "none";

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
                    class="envelope-back">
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

                <div
                    class="envelope-front">
                </div>

                <div
                    class="envelope-flap">
                </div>

            </div>

        </div>

    `;

    setTimeout(
        function () {

            document
                .getElementById(
                    "envelope"
                )
                .classList.add(
                    "opened"
                );

        },
        1000
    );

})();
