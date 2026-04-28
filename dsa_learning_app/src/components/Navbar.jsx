function Navbar({onSelect}) {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>DSA Visualizer</h2>
        <div style={styles.links}>
        <button style={styles.btn} onClick={() => onSelect('Bubble Sort')}>
          Bubble Sort
        </button>
        <button style={styles.btn} onClick={() => onSelect('Binary Search')}>
          Binary Search
        </button>
        <button style={styles.btn} onClick={() => onSelect('Linked List')}>
          Linked List
        </button>
      </div>

    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 32px',
    backgroundColor: '#1e1e2e',
    color: 'white',
  },
  logo: {
    margin: 0,
    fontSize: '20px',
  },
  links: {
    display: 'flex',
    gap: '12px',
  },
  btn: {
    padding: '8px 16px',
    backgroundColor: '#7c3aed',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default Navbar;