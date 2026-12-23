export const inputErrorsStyles = `        /* Error input state */
        .text-input.input-error {
          border-color: red !important;
          background: #fff5f7 !important;
        }
        .text-input.input-error::placeholder { color: #fca5a5; }
        .text-input.input-error:focus {
          border-color: red !important;
          box-shadow: 0 0 0 3px rgba(255,0,0,0.12) !important;
          background: #fff !important;
        }

        /* Inline error message */
        .field-error-msg {
          font-size: 0.72rem;
          color: red;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 4px;
          line-height: 1.4;
          animation: errorFadeIn 0.2s ease;
        }
        .field-error-msg::before { content: '⚠'; font-size: 0.68rem; flex-shrink: 0; }
        @keyframes errorFadeIn {
          from { opacity: 0; transform: translateY(-3px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Upload cards */
        .upload-card {
          background: #fafbff;
          border: 1.5px solid #e2e8f0;
          border-radius: 12px;
          padding: 16px 18px;
          transition: border-color 0.18s, background 0.18s;
        }
        .upload-card:hover { border-color: #f97316; }
        .upload-card.upload-card-error {
          border-color: red !important;
          background: #fff5f7 !important;
        }
        .upload-card-header {
          display: flex; justify-content: space-between;
          align-items: center; margin-bottom: 10px;
        }
        .upload-label { font-size: 0.78rem; font-weight: 600; color: #374151; }
        .upload-label.upload-label-error { color: red; }
        .upload-limit {
          font-size: 0.7rem; color: #94a3b8;
          background: #f1f5f9; padding: 2px 7px; border-radius: 5px;
        }
        .upload-controls { display: flex; align-items: center; gap: 12px; }
        .choose-file-btn {
          padding: 7px 16px;
          background: #f97316;
          color: #fff;
          border: none;
          border-radius: 8px;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          display: inline-block;
          transition: background 0.18s, transform 0.12s;
        }
        .choose-file-btn:hover { background: #ea6c0a; transform: translateY(-1px); }
        .choose-file-btn.btn-error { background: red; }
        .choose-file-btn.btn-error:hover { background: #cc0000; transform: translateY(-1px); }
        .file-name-display {
          font-size: 0.78rem; color: #94a3b8;
          white-space: nowrap; overflow: hidden;
          text-overflow: ellipsis; max-width: 160px;
        }
        .file-name-display.has-file { color: #16a34a; font-weight: 500; }
        .file-name-display.name-error { color: red; font-style: italic; font-size: 0.72rem; }
        .hidden-file-input { display: none; }
`;
