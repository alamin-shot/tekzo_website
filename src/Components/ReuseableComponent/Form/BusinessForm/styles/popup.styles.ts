export const popupStyles = `        /* Popup overlay */
        .popup-overlay {
          position: fixed; inset: 0;
          background: rgba(15,23,42,0.55);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          display: flex; align-items: center; justify-content: center;
          z-index: 2000;
          animation: overlayFadeIn 0.25s ease;
        }
        @keyframes overlayFadeIn { from { opacity:0; } to { opacity:1; } }

        .popup-modal {
          background: #fff;
          border-radius: 24px;
          padding: 52px 48px 44px;
          width: 100%; max-width: 460px;
          text-align: center;
          position: relative;
          box-shadow: 0 32px 80px rgba(0,0,0,0.18), 0 4px 16px rgba(0,0,0,0.08);
          animation: popupSlideUp 0.35s cubic-bezier(0.34,1.56,0.64,1);
          margin: 16px;
        }
        @keyframes popupSlideUp {
          from { opacity:0; transform: translateY(40px) scale(0.95); }
          to   { opacity:1; transform: translateY(0) scale(1); }
        }
        .popup-close-btn {
          position: absolute; top: 18px; right: 18px;
          width: 32px; height: 32px;
          border: none; background: #f1f5f9;
          border-radius: 8px; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: #94a3b8; font-size: 1rem;
          transition: background 0.15s, color 0.15s;
        }
        .popup-close-btn:hover { background: #e2e8f0; color: #475569; }

        .popup-success-ring {
          width: 88px; height: 88px;
          border-radius: 50%;
          background: linear-gradient(135deg, #f0fdf4, #dcfce7);
          border: 3px solid #bbf7d0;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 28px;
          animation: ringPulse 0.6s ease 0.3s both;
        }
        @keyframes ringPulse {
          0%  { transform: scale(0.6); opacity: 0; }
          70% { transform: scale(1.08); opacity: 1; }
          100%{ transform: scale(1); }
        }
        .popup-checkmark { width: 44px; height: 44px; }
        .popup-checkmark-circle {
          stroke: #16a34a; stroke-width: 2; fill: none;
          stroke-dasharray: 166; stroke-dashoffset: 166;
          animation: strokeDraw 0.5s ease 0.4s forwards;
        }
        .popup-checkmark-tick {
          stroke: #16a34a; stroke-width: 2.5; fill: none;
          stroke-linecap: round; stroke-linejoin: round;
          stroke-dasharray: 48; stroke-dashoffset: 48;
          animation: strokeDraw 0.35s ease 0.75s forwards;
        }
        @keyframes strokeDraw { to { stroke-dashoffset: 0; } }
`;
