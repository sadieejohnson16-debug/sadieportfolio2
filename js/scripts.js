<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Harry Potter - From Scratch</title>
    <link rel="stylesheet" href="css/scratch.css">
</head>
<body id="top">

    <!-- Div 1: Navigation back to Bootstrap pages and to your Web App -->
    <div class="nav-bar">
        <a href="index.html">&larr; Back to Sadie's Resume</a>
        <a href="#houses">Hogwarts Houses</a>
        <a href="#video">YouTube Video</a>
        <a href="#tableau">Tableau Graph</a>
        <a href="app.html">Harry Potter Web App &rarr;</a>
    </div>

    <!-- Div 2: Hero Header -->
    <div class="hero-header">
        <h1>The Wizarding World of Harry Potter</h1>
        <p>Exploring the Hogwarts Houses, favorite moments, and data from the series</p>
    </div>

    <!-- Div 3: Main Content with Nested List & Non-Bootstrap Image -->
    <div class="content-box" id="houses">
        <h2>Hogwarts Houses &amp; Key Details</h2>
        <p>One of the best parts of the Harry Potter universe is how each Hogwarts house highlights different strengths and values.</p>

        <!-- Unordered list embedded inside an ordered list -->
        <ol>
            <li><strong>Gryffindor</strong>
                <ul>
                    <li>Traits: Bravery, courage, and determination</li>
                    <li>House Colors: Scarlet and Gold</li>
                    <li>Notable Members: Harry Potter, Hermione Granger, Ron Weasley</li>
                </ul>
            </li>
            <li><strong>Ravenclaw</strong>
                <ul>
                    <li>Traits: Wisdom, creativity, and curiosity</li>
                    <li>House Colors: Blue and Bronze</li>
                    <li>Notable Members: Luna Lovegood, Cho Chang</li>
                </ul>
            </li>
            <li><strong>Hufflepuff</strong>
                <ul>
                    <li>Traits: Loyalty, patience, and hard work</li>
                    <li>House Colors: Yellow and Black</li>
                    <li>Notable Members: Cedric Diggory, Newt Scamander</li>
                </ul>
            </li>
            <li><strong>Slytherin</strong>
                <ul>
                    <li>Traits: Ambition, resourcefulness, and leadership</li>
                    <li>House Colors: Green and Silver</li>
                    <li>Notable Members: Severus Snape, Draco Malfoy</li>
                </ul>
            </li>
        </ol>

        <!-- Non-Bootstrap Image: save a Harry Potter image in assets/img/ as harrypotter.jpg -->
        <img src="assets/img/harrypotter.jpg" alt="Harry Potter theme image" class="hp-image">
    </div>

    <!-- Div 4: YouTube Video & Live Tableau Section -->
    <div class="content-box">
        <div class="media-box" id="video">
            <h2>Featured Harry Potter Video</h2>
            <iframe width="560" height="315" style="max-width: 100%;" src="https://www.youtube.com/embed/VyHV0BRtdxo" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>

        <div class="media-box" id="tableau">
            <h2>Interactive Harry Potter Tableau Visualization</h2>
            <!-- Paste your Tableau Public Share &rarr; Embed Code right below this line -->
            <p><em>(Paste your Tableau Public Embed Code here)</em></p>
        </div>

        <a href="#top" class="back-to-top">&uarr; Back to Top</a>
    </div>

</body>
</html>
