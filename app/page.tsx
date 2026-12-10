import Image from "next/image";

export default function Home() {
    return (
        <main>
            <header className="entete">
                <Image src="/cv-site/photo.webp" alt="Photo de Léo Leconte" width={100} height={100} />
                <div>
                    <h1>Léo Leconte</h1>
                    <p>Étudiant en BUT informatique, à la recherche d&apos;un stage en développement informatique</p>
                    <p>Lens / Hesdin - leo.leconte.pro@gmail.com - Permis B</p>
                </div>
            </header>

            <h2>À propos</h2>
            <p>
                Passionné par le développement d&apos;applications, je vise à m&apos;améliorer et à
                apprendre de nouvelles techniques. Je recherche un stage de 12 à 14 semaines à partir du 15 mars 2027.
            </p>

            <h2>Formation</h2>
            <ul>
                <li>BUT informatique à Lens</li>
                <li>Baccalauréat général mention assez bien (spécialités mathématiques et informatique)</li>
            </ul>

            <h2>Compétences</h2>
            <ul>
                <li>Programmation : Java, Python, PHP, HTML, CSS</li>
                <li>Bases de données : SQL, PL/SQL, PostgreSQL</li>
                <li>IDE : IntelliJ IDEA, Eclipse, PyCharm, VS Code, PhpStorm</li>
                <li>Gestion de version : Git, GitLab</li>
                <li>Langues : français (natif), anglais (B2), espagnol (A2)</li>
            </ul>

            <h2>Expériences</h2>
            <ul>
                <li>Chargé de clientèle à La Poste : accueil, conseils, aide pour les opérations postales</li>
                <li>Portes ouvertes : accueil des parents, présentation des projets, réponses aux questions</li>
                <li>Stage en développement informatique : stage de 10 semaines en tant que développeur fullstack chez Grow Your Business</li>
            </ul>

            <h2>Projets personnels</h2>
            <ul>
                <li>Jeu Zelda en 2D avec Java</li>
                <li>Portfolio avec Angular (en développement)</li>
            </ul>

            <h2>Points forts</h2>
            <p>Curieux, efficace, réfléchi, rigoureux</p>

            <h2>Loisirs</h2>
            <p>Karaté (ceinture marron), échecs</p>
        </main>
    );
}