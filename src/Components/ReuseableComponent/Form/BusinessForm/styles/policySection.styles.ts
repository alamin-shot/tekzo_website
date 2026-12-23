export const policySectionStyles = `        /* Shake animation */
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          15%      { transform: translateX(-6px); }
          30%      { transform: translateX(6px); }
          45%      { transform: translateX(-5px); }
          60%      { transform: translateX(4px); }
          75%      { transform: translateX(-3px); }
          90%      { transform: translateX(2px); }
        }
        .shake { animation: shake 0.55s cubic-bezier(.36,.07,.19,.97) both; }

        /* Divider */
        .form-divider { border: none; border-top: 1.5px solid #f1f5f9; margin: 8px 0 20px; }
        .full-width-input { width: 100%; }

        /* Policy section */
        .policy-section {
          margin-top: 28px;
          padding-top: 24px;
          border-top: 1.5px solid #f1f5f9;
        }
        .policy-checkbox-row { display: flex; align-items: center; gap: 10px; }
        .policy-checkbox {
          width: 18px; height: 18px;
          accent-color: #f97316;
          cursor: pointer;
          flex-shrink: 0;
        }
        .policy-text { font-size: 0.82rem; color: #64748b; }
        .policy-link {
          color: #f97316; font-weight: 600;
          text-decoration: none; transition: color 0.15s;
        }
        .policy-link:hover { color: #ea6c0a; text-decoration: underline; }
        .policy-error-msg { margin-top: 6px; }

        /* Submit footer */
        .form-footer {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 16px;
          margin-top: 28px;
        }
        .submit-error-count {
          font-size: 0.8rem;
          color: red;
          font-weight: 600;
          background: #fff1f2;
          border: 1px solid red;
          border-radius: 20px;
          padding: 5px 14px;
          display: flex;
          align-items: center;
          gap: 5px;
          animation: bannerSlide 0.3s ease;
        }
        .submit-btn {
          padding: 13px 44px;
          background: linear-gradient(135deg, #f97316, #fbbf24);
          color: #fff;
          border: none;
          border-radius: 12px;
          font-size: 0.92rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          box-shadow: 0 4px 16px rgba(249,115,22,0.35);
          transition: transform 0.15s, box-shadow 0.15s, opacity 0.15s, cursor 0.15s;
        }
        .submit-btn:not(:disabled) { cursor: pointer; }
        .submit-btn:not(:disabled):hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(249,115,22,0.4);
        }
        .submit-btn:not(:disabled):active { transform: translateY(0); }
        .submit-btn:disabled {
          opacity: 0.45;
          cursor: none;
          pointer-events: none;
        }
`;
