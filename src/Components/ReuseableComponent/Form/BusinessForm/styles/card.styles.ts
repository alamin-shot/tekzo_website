export const cardStyles = `
        .form-page-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        /* Card */
        .form-card {
          background: #fff;
          border-radius: 20px;
          box-shadow: 0 4px 40px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04);
          width: 100%;
          max-width: 1150px;
          padding: 48px 52px;
          position: relative;
          overflow: hidden;
        }
       

        /* Error banner */
        .error-banner {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          background: #fff1f2;
          border: 1.5px solid red;
          border-radius: 12px;
          padding: 14px 18px;
          margin-bottom: 28px;
          animation: bannerSlide 0.35s ease;
        }
        @keyframes bannerSlide {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .error-banner-icon {
          width: 22px; height: 22px;
          background: red;
          border-radius: 50%;
          color: #fff;
          font-size: 0.75rem;
          font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0; margin-top: 1px;
        }
        .error-banner-text {
          font-size: 0.83rem;
          color: red;
          font-weight: 500;
          line-height: 1.5;
        }
        .error-banner-text strong {
          display: block;
          font-size: 0.87rem;
          margin-bottom: 2px;
        }
`;
