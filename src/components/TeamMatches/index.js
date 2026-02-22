// Write your code here
import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

class TeamMatches extends Component {
  state = {
    teamMatchList: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getData()
  }

  getFormattedData = data => ({
    umpires: data.umpires,
    result: data.result,
    manOfTheMatch: data.man_of_the_match,
    id: data.id,
    date: data.date,
    competingTeamLogo: data.competing_team_logo,
    venue: data.venue,
    competingTeam: data.competing_team,
    firstInnings: data.first_innings,
    secondInnings: data.second_innings,
    matchStatus: data.match_status,
  })
  getData = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const formattedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: this.getFormattedData(data.latest_match_details),
      recentMatches: data.recent_matches.map(each =>
        this.getFormattedData(each),
      ),
    }

    this.setState({isLoading: false, teamMatchList: formattedData})
  }

  renderRecentMatchesList = () => {
    const {teamMatchList} = this.state
    const {recentMatches} = teamMatchList
    return (
      <ul className="match-card-container">
        {recentMatches.map(each => (
          <MatchCard each={each} key={each.id} />
        ))}
      </ul>
    )
  }
  renderTeamMatches = () => {
    const {teamMatchList} = this.state
    const {teamBannerUrl, latestMatchDetails} = teamMatchList
    return (
      <ul>
        <img src={teamBannerUrl} alt="team banner" />
        <LatestMatch latestMatchDetails={latestMatchDetails} />
        {this.renderRecentMatchesList()}
      </ul>
    )
  }
  getClassName = () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    switch (id) {
      case 'RCB':
        return 'rcb'
      case 'KKR':
        return 'kkr'
      case 'KXP':
        return 'kxp'
      case 'CSK':
        return 'csk'
      case 'RR':
        return 'rr'
      case 'MI':
        return 'mi'
      case 'SH':
        return 'srh'
      case 'DC':
        return 'dc'
      default:
        return ''
    }
  }
  renderLoader = () => (
    <div testid="loader">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  render() {
    const {isLoading} = this.state

    if (isLoading) {
      return this.renderLoader()
    }

    const className = `team-matches-container ${this.getClassName()}`

    return <div className={className}>{this.renderTeamMatches()}</div>
  }
}

export default TeamMatches
