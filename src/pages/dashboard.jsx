import CrimeMap from "../components/CrimeMap"
import CrimeTrendChart from "../components/CrimeTrendChart"
import CrimeTable from "../components/CrimeTable"
import CrimeNetwork from "../components/CrimeNetwork"

function Dashboard() {

  return (

    <div className="bg-gradient-to-b from-slate-950 to-slate-900 text-white h-screen flex flex-col">


      {/* TOP BAR */}

      <div className="h-16 flex items-center justify-between px-6 border-b border-slate-800">

        <div>
          <h1 className="text-red-500 text-xl font-bold">
            Sin City AI Crime Intelligence
          </h1>

          <p className="text-xs text-gray-400">
            Command Center
          </p>
        </div>

        <div className="flex gap-3">

          <input
            className="bg-slate-800 p-2 rounded w-72 text-sm"
            placeholder="Welcome Chief. What would you like to know?"
          />

          <button className="bg-red-600 px-3 py-2 rounded text-sm hover:bg-red-700">
            Simulate Night
          </button>

        </div>

      </div>


      {/* MAIN GRID */}

      <div className="grid grid-cols-12 gap-4 p-4 flex-1 overflow-hidden">



        {/* LEFT PANEL */}

        <div className="col-span-3 bg-slate-900/70 backdrop-blur-md border border-slate-800 shadow-xl p-4 rounded-xl overflow-y-auto">


          <h2 className="text-sm text-gray-400 uppercase mb-3 tracking-wider">
            Crime Analytics
          </h2>

          <CrimeTable/>

          <hr className="my-4 border-slate-700"/>

          <h2 className="text-sm text-gray-400 uppercase mb-2 tracking-wider">
            Statistics
          </h2>

          <div className="text-sm space-y-1">
            <p>Total Incidents: 72</p>
            <p>High Risk Zones: 6</p>
          </div>

          <hr className="my-4 border-slate-700"/>

          <h2 className="text-sm text-gray-400 uppercase mb-2 tracking-wider">
            Crime Trend
          </h2>

          <CrimeTrendChart/>

        </div>


        {/* CENTER MAP */}

        <div className="col-span-6 relative bg-black rounded-xl border border border-red-500/50 shadow-[0_0_30px_rgba(239,68,68,0.2)]
 shadow-lg shadow-red-500/10 overflow-hidden flex flex-col">

          {/* AI probability widget */}

          <div className="absolute top-4 right-4 bg-black/80 border border-red-500 p-3 rounded z-10">

            <p className="text-gray-400 text-sm">Crime Probability</p>
            <p className="text-red-500 text-xl font-bold">HIGH</p>

          </div>

          <div className="flex-1">
            <CrimeMap/>
          </div>

        </div>


        {/* RIGHT PANEL */}

      <div className="col-span-3 bg-slate-900/70 backdrop-blur-md border border-slate-800 shadow-xl
 p-4 rounded-xl overflow-hidden">



  <h2 className="text-sm text-gray-400 uppercase mb-3 tracking-wider">
    AI Police Strategist
  </h2>

  <p className="text-sm mb-2">
    Where should we deploy officers tonight?
  </p>

  <div className="bg-slate-800 p-3 rounded text-sm">

    Deploy 3 patrol units near Casino District  
    between 12–2 AM.

  </div>

  <hr className="my-4 border-slate-700"/>

  {/* NETWORK GRAPH */}

  <h2 className="text-sm text-gray-400 uppercase mb-3 tracking-wider">
    Network Analysis
  </h2>

  <div className="mt-2">
  <CrimeNetwork/>
</div>


  <hr className="my-4 border-slate-700"/>

  <h2 className="text-sm text-gray-400 uppercase mb-3 tracking-wider">
    Upcoming Incidents
  </h2>

  <div className="text-sm space-y-1">
    <p>12:00 AM — Car Theft</p>
    <p>1:30 AM — Drug Deal</p>
  </div>

</div>

      </div>

    </div>

  )

}

export default Dashboard