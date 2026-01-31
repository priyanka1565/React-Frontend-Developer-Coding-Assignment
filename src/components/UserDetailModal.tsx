import React, { useEffect, useRef } from 'react';
import type{ User } from '../types/user';
import { useKeyPress } from '../hooks/useKeyPress';
import './UserDetailModal.css';

interface UserDetailModalProps {
  user: User | null;
  onClose: () => void;
}

export const UserDetailModal: React.FC<UserDetailModalProps> = ({ user, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
   useKeyPress('Escape', onClose, !!user);


  useEffect(() => {
    if (user && modalRef.current) {
      const firstFocusable = modalRef.current.querySelector('button') as HTMLElement;
      firstFocusable?.focus();
    }
  }, [user]);


  useEffect(() => {
    if (user) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [user]);

  if (!user) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="modal-overlay"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-content" ref={modalRef}>
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">User Details</h2>
          <button
            className="close-button"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="modal-body">
          <div className="detail-section">
            <div className="user-avatar-large">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h3 className="detail-name">{user.name}</h3>
            <p className="detail-username">@{user.username}</p>
          </div>

          <div className="detail-section">
            <h4 className="section-title">Contact Information</h4>
            <div className="detail-item">
              <span className="detail-label">Email:</span>
              <a href={`mailto:${user.email}`} className="detail-value link">
                {user.email}
              </a>
            </div>
            <div className="detail-item">
              <span className="detail-label">Phone:</span>
              <span className="detail-value">{user.phone}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Website:</span>
              <a
                href={`http://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="detail-value link"
              >
                {user.website}
              </a>
            </div>
          </div>

          <div className="detail-section">
            <h4 className="section-title">Address</h4>
            <div className="detail-item">
              <span className="detail-label">Street:</span>
              <span className="detail-value">
                {user.address.street}, {user.address.suite}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">City:</span>
              <span className="detail-value">{user.address.city}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Zipcode:</span>
              <span className="detail-value">{user.address.zipcode}</span>
            </div>
          </div>

          <div className="detail-section">
            <h4 className="section-title">Company</h4>
            <div className="detail-item">
              <span className="detail-label">Name:</span>
              <span className="detail-value">{user.company.name}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Catchphrase:</span>
              <span className="detail-value">{user.company.catchPhrase}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Business:</span>
              <span className="detail-value">{user.company.bs}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
