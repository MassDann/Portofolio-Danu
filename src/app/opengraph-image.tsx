import { ImageResponse } from 'next/og';

export const alt = 'Danu Rizkyarto | Web Developer & Infrastruktur TI';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0F1713',
          color: '#F2EEE3',
          padding: '64px 76px',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid #283830',
            paddingBottom: '24px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                backgroundColor: '#0B4F3A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: 800,
                color: '#F8F6F0',
                letterSpacing: '-0.03em',
              }}
            >
              DR
            </div>
            <span
              style={{
                fontSize: '20px',
                color: '#DCE8DD',
                letterSpacing: '0.08em',
              }}
            >
              PORTOFOLIO
            </span>
          </div>

          <span
            style={{
              fontSize: '18px',
              color: '#E8A33D',
              letterSpacing: '0.06em',
            }}
          >
            DEPOK, INDONESIA
          </span>
        </div>

        {/* Center headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '74px',
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: '-0.02em',
              color: '#F8F6F0',
            }}
          >
            DANU RIZKYARTO
          </div>
          <div
            style={{
              width: '120px',
              height: '5px',
              borderRadius: '4px',
              backgroundColor: '#E8A33D',
            }}
          />
          <div
            style={{
              fontSize: '28px',
              color: '#DCE8DD',
              lineHeight: 1.35,
            }}
          >
            Web Developer (Laravel &amp; React) &amp; Infrastruktur TI
          </div>
        </div>

        {/* Bottom credentials strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #283830',
            paddingTop: '24px',
            fontSize: '19px',
            color: '#A8BFB0',
          }}
        >
          <span>SIMAIN Kemenperin RI · Trash Point (HKI) · JUMIN 2026</span>
          <span style={{ color: '#F8F6F0', fontWeight: 700 }}>@MassDann</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
