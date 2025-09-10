import styles from './LoadMoreBtn.module.css';

export default function LoadMoreBtn({ onClick, disabled }) {
  return (
    <button
      type="button"
      className={styles.more}
      onClick={onClick}
      disabled={disabled}
    >
      Daha Fazla Yükle
    </button>
  );
}
