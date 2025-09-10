import styles from './ImageGallery.module.css';
import ImageCard from '../ImageCard/ImageCard.jsx';

export default function ImageGallery({ images, onSelect }) {
  if (!images?.length) return null;

  return (
    <ul className={styles.grid}>
      {images.map(img => (
        <li key={img.id} className={styles.item}>
          <ImageCard img={img} onClick={() => onSelect(img)} />
        </li>
      ))}
    </ul>
  );
}
