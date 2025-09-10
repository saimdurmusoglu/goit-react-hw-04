import styles from './ImageCard.module.css';

export default function ImageCard({ img, onClick }) {
  const alt = img.alt_description || img.description || 'image';
  return (
    <div className={styles.card} onClick={onClick}>
      <img src={img.urls.small} alt={alt} className={styles.img} />
    </div>
  );
}
