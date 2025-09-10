import styles from './ErrorMessage.module.css';

export default function ErrorMessage({
  message = 'Bir şeyler ters gitti. Lütfen tekrar deneyin.',
}) {
  return <div className={styles.text}>{message}</div>;
}
