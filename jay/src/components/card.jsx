import styles from "./UI.module.css";

function Card({ isActive }) {
  return (
    <div
      className={`${styles.card} ${
        isActive ? styles.active : styles.inactive
      }`}
    >
      <h2 className={styles.title}>Card Title</h2>
      <p>Card content here</p>
    </div>
  );
}

export default Card;
