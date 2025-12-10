import React, { Component } from 'react'
import loading from './loading.gif'

// export class Spinner extends Component {
//   render() {

const Spinner=()=>{
    return (
      <div className="d-flex justify-content-center my-3">
        <img src={loading} alt="loading" />
      </div>
    )
  }
  
  // }
// }

export default Spinner
