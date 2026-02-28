import './index.css'

const MatchCard = props => {
  const {matchDetails} = props

  if (!matchDetails) {
    return null
  }

  const {competingTeam, competingTeamLogo, result, matchStatus} = matchDetails

  const matchStatusClass = matchStatus === 'Won' ? 'won' : 'lost'

  return (
    <li className="match-card">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="card-image"
      />
      <p>{competingTeam}</p>
      <p>{result}</p>
      <p className={matchStatusClass}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
