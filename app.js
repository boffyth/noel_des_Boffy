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
