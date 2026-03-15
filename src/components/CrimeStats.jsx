function CrimeStats(){

 return(

  <div style={{
    display:"flex",
    gap:"20px",
    marginBottom:"20px"
  }}>

    <div style={{background:"#f1f5f9",padding:"20px"}}>
      <p>Total Crimes</p>
      <h2>124</h2>
    </div>

    <div style={{background:"#f1f5f9",padding:"20px"}}>
      <p>High Risk Zones</p>
      <h2>5</h2>
    </div>

    <div style={{background:"#f1f5f9",padding:"20px"}}>
      <p>Active Patrols</p>
      <h2>12</h2>
    </div>

  </div>

 )

}

export default CrimeStats