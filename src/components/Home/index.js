// Write your code here
import {Component} from 'react'
import './index.css'
import TeamCard from '../TeamCard'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
class Home extends Component {
  state = {teamsList: [], isLoading: true}
  componentDidMount() {
    this.getData()
  }
  getData = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const teams = data.teams
    const updatedDate = teams.map(each => ({
      name: each.name,
      id: each.id,
      teamImageUrl: each.team_image_url,
    }))
    this.setState({teamsList: updatedDate, isLoading: false})
  }
  renderLoader = () => (
    <div testid="loader">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  render() {
    const {isLoading, teamsList} = this.state
    return (
      <div className="container">
        <div className="header">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
            height="35px"
            width="35px"
            className="ipl-logo"
          />
          <h1>IPL Dashboard</h1>
        </div>

        {isLoading ? (
          this.renderLoader()
        ) : (
          <ul className="list-container">
            {teamsList.map(eachTeam => (
              <TeamCard eachTeam={eachTeam} key={eachTeam.id} />
            ))}
          </ul>
        )}
      </div>
    )
  }
}
export default Home
