import styles from './AgentHeader.module.css';

const ASSETS = {
  sidebar: 'https://www.figma.com/api/mcp/asset/c114f974-d436-4019-83c9-7fae421e51c3',
  ai:      'https://www.figma.com/api/mcp/asset/7bec535e-60ef-40f4-b26b-54957f6269be',
  expand:  'https://www.figma.com/api/mcp/asset/bfefd64b-288d-4761-b76e-3e84d70472ab',
};

export default function AgentHeader() {
  return (
    <div className={styles.agentHeader}>
      <button className={styles.iconBtn}>
        <img src={ASSETS.sidebar} alt="Sidebar" className={styles.icon} />
      </button>
      <div className={styles.center}>
        <img src={ASSETS.ai} alt="AI" className={styles.aiIcon} />
      </div>
      <button className={styles.iconBtn}>
        <img src={ASSETS.expand} alt="Expand" className={styles.icon} />
      </button>
    </div>
  );
}
