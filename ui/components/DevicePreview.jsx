import phoneFrame from './phone-frame.svg';
import './device-preview.css';

// The Magic UI screen cutout holds the live draft so both previews update together.
export default function DevicePreview({ mode, children }) {
  if (mode !== 'mobile') return children;
  return <div className="phone-proof">
    <div className="phone-proof-screen" role="region" tabIndex={0} aria-label="Texto da prévia de celular">
      {children}
    </div>
    <img src={phoneFrame} className="phone-proof-frame" alt="" width="433" height="882" />
  </div>;
}
