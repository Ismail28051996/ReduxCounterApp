import React, { Component } from 'react'

class Student extends Component {
    
    componentWillUnmount(){
        console.log("component wil unmout")
    }
    
  render() {
    return (
      <div>
        <h1>Student</h1>
      </div>
    )
  }
}

export default Student