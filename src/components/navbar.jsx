import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"

const crimes = [
  {
    id: 1,
    type: "Robbery",
    location: "Casino District",
    lat: 36.1147,
    lng: -115.1728,
    severity: "High"
  },
  {
    id: 2,
    type: "Drug Trade",
    location: "Downtown",
    lat: 36.1699,
    lng: -115.1398,
    severity: "Medium"
  },
  {
    id: 3,
    type: "Fraud",
    location: "Luxury Hotel",
    lat: 36.1215,
    lng: -115.1739,
    severity: "Low"
  }
]

function CrimeMap(){

 return(

  <MapContainer
   center={[36.1147,-115.1728]}
   zoom={13}
   style={{height:"500px"}}
  >

   <TileLayer
    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
   />

   {crimes.map(crime => (

    <Marker key={crime.id} position={[crime.lat, crime.lng]}>

      <Popup>
        <b>{crime.type}</b><br/>
        {crime.location}<br/>
        Severity: {crime.severity}
      </Popup>

    </Marker>

   ))}

  </MapContainer>

 )

}

export default CrimeMap