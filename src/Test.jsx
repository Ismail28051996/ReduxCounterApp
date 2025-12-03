import React, { Component,lazy, Suspense} from 'react'
// import Student from './Student';

const StudentData = lazy(() => import('./Student'));

 class Test extends Component {
    constructor(){
        super();
        // this.state = {
        //   count:1
        // }  
        this.state={
          show:false
        }
        console.log("construtor");
    }
    // const [count, setCount] =useState();
    componentDidMount(){
        console.log("component Did Mount")
    }
    componentDidUpdate(prevProps, prevState, snapshot){
      console.log("component Did Update")
      //  if (this.props.userID !== prevProps.userID) {
      //     this.fetchData(this.props.userID);
      //   }
    }
  render() {
    console.log('render')
    return (
     <>
        <h1>Component Life Cycle Methods</h1>
        <h3>3 Phases of Component Life Cycle</h3>
        <h4>Component will Unmount</h4>
        {
          this.state.show ? 
          <Suspense fallback={<h1>Loading ......</h1>}>
            <StudentData />
          </Suspense>
          : "Child Component"
        }
       
        
        <button onClick={()=>this.setState({show:!this.state.show})}>Toggle</button>

        {/* <h4>count : {this.state.count}</h4> */}
        {/* <button onClick={()=>this.setState({count:2})}>Increment</button> */}
        {/* <button style={{margin:"10px"}}>Load Component</button> <br />
        <button style={{margin:"10px"}}>Update Component</button><br />
        <button>Remove(unMount) Component</button>  */}
     </>
    )
  }
}

export default Test;