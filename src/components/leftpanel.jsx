function Navbar(){

 return(

  <div style={{
   height:"70px",
   background:"#0f172a",
   color:"white",
   display:"flex",
   alignItems:"center",
   justifyContent:"space-between",
   padding:"0 20px"
  }}>

   <h2 style={{color:"#f43f5e"}}>
    Sin City AI Crime Intelligence
   </h2>

   <input
     placeholder="Welcome Chief. What would you like to know?"
     style={{
       width:"350px",
       padding:"8px",
       borderRadius:"6px",
       border:"none"
     }}
   />

  </div>

 )

}

export default Navbar