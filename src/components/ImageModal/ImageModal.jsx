import styles from './ImageModal.module.css';
import Modal from 'react-modal';

export default function ImageModal({ isOpen, onClose, image }) {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      overlayClassName={styles.overlay}
      className={styles.modal}
    >
      {image && (
        <>
          <img
            className={styles.img}
            src={image.urls.regular}
            alt={image.alt_description || 'image'}
          />
          {image.user && (
            <div className={styles.meta}>
              <p>
                <strong>Author:</strong> {image.user.name}
              </p>
              <p>
                <strong>Likes:</strong> {image.likes}
              </p>
            </div>
          )}
        </>
      )}
    </Modal>
  );
}
