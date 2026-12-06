// Write your code here
import './index.css'
import {Component} from 'react'

class DigitalTimer extends Component {
  state = {seconds: 25 * 60, isStart: false, inputTime: 25}

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  onClickStart = () => {
    const {seconds} = this.state
    if (seconds !== 0) {
      this.setState({isStart: true})
      this.timerId = setInterval(() => {
        this.setState(prevState => {
          if (prevState.seconds > 0) {
            return {seconds: prevState.seconds - 1}
          }
          this.stopTimer()
          return {seconds: 0}
        })
      }, 1000)
    }
  }

  onClickStop = () => {
    this.stopTimer()
    this.setState({isStart: false})
  }

  stopTimer = () => {
    clearInterval(this.timerId)
  }

  onClickIncrement = () => {
    const {isStart} = this.state
    if (!isStart) {
      this.setState(prevState => ({inputTime: prevState.inputTime + 1}))
      this.setState(prevState => ({seconds: prevState.inputTime * 60}))
    }
  }

  onClickDecrement = () => {
    const {inputTime, isStart} = this.state

    if (inputTime !== 0 && !isStart) {
      this.setState(prevState => ({inputTime: prevState.inputTime - 1}))
      this.setState(prevState => ({seconds: prevState.inputTime * 60}))
    }
  }

  onClickReset = () => {
    this.stopTimer()
    this.setState({inputTime: 25, seconds: 25 * 60, isStart: false})
  }

  render() {
    const {seconds, isStart, inputTime} = this.state
    const min = Math.floor(seconds / 60)
    const sec = Math.floor(seconds % 60)
    const startImgUrl =
      'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'
    const pauseImageUrl =
      'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'

    return (
      <div className="bg-main">
        <h1>Digital Timer</h1>
        <div className="bg-sub">
          <div className="timer-view-card">
            <div className="time-details-heading">
              <h1 className="dashborad-heading-1">
                {min > 9 ? min : `0${min}`}:{sec > 9 ? sec : `0${sec}`}
              </h1>
              <p className="dashborad-heading-2">
                {isStart ? 'Running' : 'Paused'}
              </p>
            </div>
          </div>
          <div className="timer-controller-card">
            <div className="timer-controller">
              {isStart ? (
                <button type="button" onClick={this.onClickStop}>
                  <div className="timer-controller">
                    <img
                      src={pauseImageUrl}
                      alt="pause icon"
                      className="controller-img"
                    />
                    <p>Pause</p>
                  </div>
                </button>
              ) : (
                <button type="button" onClick={this.onClickStart}>
                  <div className="timer-controller">
                    <img
                      src={startImgUrl}
                      alt="play icon"
                      className="controller-img"
                    />
                    <p>Start</p>
                  </div>
                </button>
              )}
              <button type="button" onClick={this.onClickReset}>
                <div className="timer-controller">
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                    alt="reset icon"
                    className="controller-img"
                  />
                  <p>Reset</p>
                </div>
              </button>
            </div>
            <p>Set Timer Limit</p>
            <div className="time-changer-card">
              <button type="button" onClick={this.onClickDecrement}>
                -
              </button>
              <p className="inc-or-dec">{inputTime}</p>
              <button type="button" onClick={this.onClickIncrement}>
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer
