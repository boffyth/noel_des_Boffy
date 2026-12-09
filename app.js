<!DOCTYPE html>
<html lang="fr">

<head>

<meta charset="UTF-8">

<meta
    name="viewport"
    content="width=device-width, initial-scale=1">

<title>
Le Grand Secret Santa des Boffy
</title>

<link rel="stylesheet" href="styles.css">

</head>

<body>

<div class="container">

<header>

<div class="workshop-header">
🎅 Atelier du Père Boffy 🎅
</div>

<h1>
🎄 Le Grand Secret Santa des Boffy 🎄
</h1>

<p class="description">
L'échange des cadeaux se fera pour Noël le 25 décembre.
</p>

</header>

<div
    id="generator"
    class="card">

<h2>
Participants
</h2>

<textarea id="participants">Thomas
Emma
Pierre
Julie</textarea>

<button id="btnGenerate">
🎁 Générer le tirage
</button>

<div id="links"></div>

</div>

<div
    id="secret"
    class="card hidden">
</div>

</div>

<script src="app.js"></script>

</body>

</html>
