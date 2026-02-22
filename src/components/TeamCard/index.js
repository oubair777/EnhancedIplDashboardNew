// Write your code here
import './index.css'
import {Link} from 'react-router-dom'

const TeamCard = props => {
  const {eachTeam} = props
  const {id, name, teamImageUrl} = eachTeam
  return (
    <Link to={`/team-matches/${id}`}>
      <li className="team-list">
        <div>
          <img src={teamImageUrl} alt={name} height="70px" width="70px" />
        </div>
        <div>
          <p>{name}</p>
        </div>
      </li>
    </Link>
  )
}
export default TeamCard
