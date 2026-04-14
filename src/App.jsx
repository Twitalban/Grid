import ProductHeader from './components/ProductHeader';
import AgentHeader from './components/AgentHeader';
import DotCanvas from './components/DotCanvas';
import ChatContainer from './components/ChatContainer';
import styles from './App.module.css';

export default function App() {
  return (
    <>
      <ProductHeader />
      <AgentHeader />
      <main className={styles.main}>
        <DotCanvas />
        <div className={styles.content}>
          <ChatContainer />
          <footer className={styles.footer}>
            Vibe AI assistant can make mistakes. Please double-check responses.{' '}
            <a href="#">Give us feedback</a>
          </footer>
        </div>
      </main>
    </>
  );
}
