import { useRef } from 'react';
import styles from './ChatContainer.module.css';

const ASSETS = {
  ai:      'https://www.figma.com/api/mcp/asset/7bec535e-60ef-40f4-b26b-54957f6269be',
  create:  'https://www.figma.com/api/mcp/asset/b01a7287-0371-49a8-9306-b03dda224388',
  monitor: 'https://www.figma.com/api/mcp/asset/f890ebd6-d7e3-4b1e-b5cf-5bc0d2654eb3',
  send:    'https://www.figma.com/api/mcp/asset/17b39e8a-125e-46b6-a2d7-c1d27e5bc2bd',
};

export default function ChatContainer() {
  const textareaRef   = useRef(null);
  const placeholderRef = useRef(null);

  function handleBoxClick() {
    if (placeholderRef.current) {
      placeholderRef.current.style.display = 'none';
    }
    textareaRef.current?.focus();
  }

  function handleInput() {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = ta.scrollHeight + 'px';
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      console.log('Send:', textareaRef.current?.value.trim());
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.greeting}>
        <div className={styles.aiAvatar}>
          <img src={ASSETS.ai} alt="AI" />
        </div>
        <h1 className={styles.greetingText}>Hi Gary!</h1>
      </div>

      <div className={styles.promptArea}>
        <div className={styles.promptBox} onClick={handleBoxClick}>
          <div className={styles.promptTextRow}>
            <p ref={placeholderRef} className={styles.placeholder}>
              Ask anything about your campaigns. Type / for shortcuts
            </p>
            <textarea
              ref={textareaRef}
              className={styles.textarea}
              rows={1}
              onInput={handleInput}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className={styles.promptActions}>
            <button className={styles.sendBtn}>
              <img src={ASSETS.send} alt="Send" className={styles.sendIcon} />
            </button>
          </div>
        </div>

        <div className={styles.suggestions}>
          <button className={styles.suggestionBtn}>
            <img src={ASSETS.create} alt="" className={styles.icon} />
            Create
          </button>
          <button className={styles.suggestionBtn}>
            <img src={ASSETS.monitor} alt="" className={styles.icon} />
            Monitor
          </button>
        </div>
      </div>

      <p className={styles.moreSoon}>More capacities soon...</p>
    </div>
  );
}
