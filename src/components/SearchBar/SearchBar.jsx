import { useState } from 'react';
import styles from './SearchBar.module.css';
import toast from 'react-hot-toast';
import { FaSearch } from 'react-icons/fa';

export default function SearchBar({ onSubmit }) {
  const [value, setValue] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    const query = value.trim();
    if (!query) {
      toast.error('Görsel aramak için bir kelime yazın');
      return;
    }
    onSubmit(query);
  };

  return (
    <header className={styles.header}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <button className={styles.iconBtn} type="submit" aria-label="Search">
          <FaSearch />
        </button>

        <input
          className={styles.input}
          type="text"
          autoComplete="off"
          autoFocus
          placeholder="Search images and photos"
          value={value}
          onChange={e => setValue(e.target.value)}
        />
      </form>
    </header>
  );
}
