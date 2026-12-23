export const popupInfoStyles = `        .popup-title {
          font-size: 1.5rem; font-weight: 700;
          color: #0f172a; letter-spacing: -0.02em; margin-bottom: 10px;
        }
        .popup-subtitle {
          font-size: 0.88rem; color: #64748b;
          line-height: 1.6; margin-bottom: 8px;
        }
        .popup-divider { border: none; border-top: 1.5px solid #f1f5f9; margin-bottom: 20px; }
        .popup-info-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 10px; margin-bottom: 28px; text-align: left;
        }
        .popup-info-item { background: #f8fafc; border-radius: 10px; padding: 11px 13px; }
        .popup-info-label {
          font-size: 0.67rem; font-weight: 600;
          text-transform: uppercase; letter-spacing: 0.1em;
          color: #94a3b8; margin-bottom: 3px;
        }
        .popup-info-value {
          font-size: 0.82rem; font-weight: 600; color: #0f172a;
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .popup-action-btn {
          width: 100%; padding: 14px;
          background: linear-gradient(135deg, #f97316, #fbbf24);
          color: #fff; border: none; border-radius: 12px;
          font-size: 0.92rem; font-weight: 700;
          cursor: pointer; letter-spacing: 0.02em;
          box-shadow: 0 4px 16px rgba(249,115,22,0.35);
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .popup-action-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(249,115,22,0.4);
        }
        .popup-secondary-btn {
          width: 100%; padding: 12px;
          background: transparent; color: #64748b;
          border: 1.5px solid #e2e8f0; border-radius: 12px;
          font-size: 0.88rem; font-weight: 500;
          cursor: pointer; margin-top: 10px;
          transition: border-color 0.15s, color 0.15s, background 0.15s;
        }
        .popup-secondary-btn:hover {
          border-color: #cbd5e1; background: #f8fafc; color: #374151;
        }

        @media (max-width: 800px) {
          .form-card { padding: 32px 20px; }
          .form-layout { grid-template-columns: 1fr; }
          .field-row-2, .field-row-3 { grid-template-columns: 1fr; }
        }
      `;
