import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet"
import { useEffect } from "react"
import "leaflet/dist/leaflet.css"
import "leaflet.heat"
import L from "leaflet"

// crime data
const crimes = [
  {
    id: 1,
    type: "Robbery",
    lat: 36.1147,
    lng: -115.1728
  },
  {
    id: 2,
    type: "Drug Deal",
    lat: 36.1015,
    lng: -115.1739
  }
]

// glowing pulse marker
const redIcon = new L.DivIcon({
  className: "crime-marker",
  html: `<div class="pulse-marker"></div>`,
  iconSize: [20, 20]
})

// heatmap component
function HeatmapLayer() {

  const map = useMap()

  useEffect(() => {

    const heatData = [
      [36.1147, -115.1728, 0.9],
      [36.1015, -115.1739, 0.8],
      [36.1200, -115.1600, 0.7],
      [36.1100, -115.1800, 0.6]
    ]

    const heat = L.heatLayer(heatData, {
      radius: 40,
      blur: 30,
      maxZoom: 17,
      gradient: {
        0.2: "#3b82f6",
        0.4: "#22c55e",
        0.6: "#facc15",
        0.8: "#fb923c",
        1.0: "#ef4444"
      }
    })

    heat.addTo(map)

  }, [map])

  return null
}

function CrimeMap() {

  return (

    <MapContainer
      center={[36.1147, -115.1728]}
      zoom={11}
      style={{ height: "100%", width: "100%" }}
    >

      {/* DARK MAP */}

      <TileLayer
 url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
/>


      {/* HEATMAP */}

      <HeatmapLayer />

      {/* CRIME CIRCLES */}

      {crimes.map(crime => (

        <Circle
          key={"circle-" + crime.id}
          center={[crime.lat, crime.lng]}
          radius={900}
          pathOptions={{
            color: "#ff3b3b",
            fillColor: "#ff3b3b",
            fillOpacity: 0.18,
            weight: 3
          }}
        />

      ))}

      {/* MARKERS */}

      {crimes.map(crime => (

        <Marker
          key={crime.id}
          position={[crime.lat, crime.lng]}
          icon={redIcon}
        >

          <Popup>
            {crime.type}
          </Popup>

        </Marker>

      ))}

      {/* AI PREDICTION ZONE */}

      <Circle
        center={[36.1147, -115.1728]}
        radius={2000}
        pathOptions={{
          color: "#ff0000",
          fillColor: "#ff0000",
          fillOpacity: 0.08,
          weight: 2
        }}
      />

    </MapContainer>

  )

}

export default CrimeMap
