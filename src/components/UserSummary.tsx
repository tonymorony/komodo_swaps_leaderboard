export default function UserSummary() {
  return (
    <div className="panel glow" style={{marginBottom: 16}}>
      <div className="row banner-wrap" style={{justifyContent: 'space-between', alignItems: 'center'}}>
        <div className="col" style={{gap: 6}}>
          <h3 style={{color: '#cdd6e5'}}>Komodo x DGB x Pirate Leaderboard</h3>
          <div className="sub">
            Swap DGB/KMD and ARRR/KMD on the <a href="http://app.komodoplatform.com/" target="_blank" rel="noopener noreferrer">Komodo DEX</a>,
            climb the ranks, and win leaderboard prizes.
          </div>
        </div>
        <div className="row" style={{gap: 12}}>
          <img className="brand-logo" src="/komodo.svg" alt="Komodo" />
          <img className="brand-logo" src="/dgb.svg" alt="DigiByte" />
          <img className="brand-logo" src="/pirate.svg" alt="Pirate Chain" />
          <a href="https://blog.example.com/komodo-competition-rules" target="_blank" rel="noopener noreferrer">
            <button className="secondary">Rules</button>
          </a>
        </div>
      </div>
    </div>
  )
}


