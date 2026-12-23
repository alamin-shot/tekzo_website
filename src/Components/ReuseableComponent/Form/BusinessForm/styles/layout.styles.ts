export const layoutStyles = `        /* Layout */
        .form-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 0 48px; }
        .form-main-section { display: flex; flex-direction: column; }
        .form-upload-section { display: flex; flex-direction: column; gap: 20px; }

        /* Section titles */
        .form-section-title {
          font-size: 0.7rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #94a3b8; margin-bottom: 16px; margin-top: 28px;
        }
        .form-section-title:first-child { margin-top: 0; }

        /* Field groups */
        .field-group { display: flex; flex-direction: column; gap: 5px; margin-bottom: 16px; }
        .field-row { display: grid; gap: 14px; margin-bottom: 16px; }
        .field-row-2 { grid-template-columns: 1fr 1fr; }
        .field-row-3 { grid-template-columns: 1fr 1fr 1fr; }
        .field-row .field-group,
        .field-row-2 .field-group,
        .field-row-3 .field-group { margin-bottom: 0; }

        /* Labels */
        label.field-label {
          font-size: 0.78rem; font-weight: 600;
          color: #374151; letter-spacing: 0.01em;
        }
        label.field-label.label-error { color: red; }
        .required-star { color: red; margin-left: 2px; }

        /* Inputs */
        .text-input {
          height: 42px;
          border: 1.5px solid #e2e8f0;
          border-radius: 10px;
          padding: 0 14px;
          font-size: 0.85rem;
          color: #0f172a;
          background: #fafbff;
          transition: border-color 0.18s, box-shadow 0.18s, background 0.18s;
          width: 100%;
          outline: none;
          -webkit-appearance: none;
          appearance: none;
        }
        .text-input::placeholder { color: #cbd5e1; font-weight: 400; }
        .text-input:focus {
          border-color: #f97316;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(249,115,22,0.12);
        }
`;
