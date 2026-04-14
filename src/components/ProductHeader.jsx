import styles from './ProductHeader.module.css';

const ASSETS = {
  logo:        'https://www.figma.com/api/mcp/asset/18306de3-47cf-43e2-ab82-4f4e0a42b754',
  gift:        'https://www.figma.com/api/mcp/asset/c4843bb9-b74d-4a68-94e1-fa70b10cb61d',
  bell:        'https://www.figma.com/api/mcp/asset/afd02e63-56ba-452f-8c7b-c62ad7233b63',
  xmark:       'https://www.figma.com/api/mcp/asset/fb1f48a4-5be5-494a-adc3-bc557e8bf7a1',
  building:    'https://www.figma.com/api/mcp/asset/d00340d6-009e-4529-baca-583a426077bc',
  chevronDown: 'https://www.figma.com/api/mcp/asset/3fd8226c-5937-4119-9f5a-e14d0b021b45',
};

const NAV_ITEMS = ['Dashboard', 'Campaigns', 'Reports', 'Library'];

export default function ProductHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.logoWrap}>
          <img src={ASSETS.logo} alt="Vibe" className={styles.logoImg} />
        </div>

        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              href="#"
              className={`${styles.navItem} ${item === 'Dashboard' ? styles.active : ''}`}
            >
              {item}
              {item === 'Dashboard' && <span className={styles.indicator} />}
            </a>
          ))}
        </nav>
      </div>

      <div className={styles.right}>
        <button className={styles.referBtn}>
          <img src={ASSETS.gift} alt="" className={styles.icon} />
          Refer &amp; earn $1,000
        </button>

        <div className={styles.notificationBtn}>
          <img src={ASSETS.bell} alt="Notifications" className={styles.icon} />
          <span className={styles.badge}>2</span>
        </div>

        <button className={styles.askBtn}>
          <img src={ASSETS.xmark} alt="" className={styles.icon} />
          Ask assistant
        </button>

        <div className={styles.accountSelector}>
          <div className={styles.accountIcon}>
            <img src={ASSETS.building} alt="" className={styles.iconSm} />
          </div>
          <span>Account name</span>
          <img src={ASSETS.chevronDown} alt="" className={styles.icon} />
        </div>
      </div>
    </header>
  );
}
