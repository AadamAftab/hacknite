function CrimeTable() {

 const crimes = [
  { priority: "1X", incident: "Robbery", location: "White Club" },
  { priority: "12", incident: "Drug Bust", location: "Strip Club" },
  { priority: "21", incident: "Homicide", location: "West Side" }
 ]

 return (

  <div className="text-sm">

   <table className="w-full">

    <thead className="text-gray-400">
      <tr>
        <th>Priority</th>
        <th>Incident</th>
        <th>Location</th>
      </tr>
    </thead>

    <tbody>

      {crimes.map((c,i) => (

        <tr key={i} className="border-t border-slate-800">

          <td className="text-red-400">{c.priority}</td>
          <td>{c.incident}</td>
          <td>{c.location}</td>

        </tr>

      ))}

    </tbody>

   </table>

  </div>

 )

}

export default CrimeTable