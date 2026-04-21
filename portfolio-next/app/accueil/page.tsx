import Link from "next/link";
// import styles from "./page.module.css";
export default function Page() {
  return (
    <div>
      <h1>Accueil</h1>
      <Link href="/projects">Projets</Link>
      <br />
      <Link href="/contact">Contact</Link>
    </div>
  );
}