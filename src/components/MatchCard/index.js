// Write your code here
import './index.css'

const MatchCard = props => {
  const {each} = props
  const {competingTeam, competingTeamLogo, result, matchStatus} = each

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
      <p className={`${matchStatusClass}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
