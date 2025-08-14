import React from "react";

class Services extends React.Component{
    render(){

console.log(this.props);

        return(
<>



 <h1 style={{color:"yellow",backgroundColor:"gray",textAlign:"center"}}>Services</h1>
<div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
  <div className="card" style={{ width: "18rem", textAlign: "center", backgroundColor: "grey", color: "red" }}>
    <div className="card-body">
      <h5 className="card-title">{this.props.service1}</h5>
      <h5 className="card-text">{this.props.service2}</h5>
      <h5 className="card-text">{this.props.service3}</h5>
    </div>
  </div>
</div>

</>

        )
    }
}

export default Services;