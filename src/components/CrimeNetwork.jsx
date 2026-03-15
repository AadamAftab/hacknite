import ForceGraph2D from "react-force-graph-2d"

const data = {
  nodes: [
    { id: "Tony" },
    { id: "Nick" },
    { id: "Vince" },
    { id: "Cartel" },
    { id: "Casino" }
  ],
  links: [
    { source: "Tony", target: "Nick" },
    { source: "Tony", target: "Vince" },
    { source: "Tony", target: "Cartel" },
    { source: "Tony", target: "Casino" }
  ]
}

function CrimeNetwork() {
  return (
    <div className="w-full h-48 flex justify-center items-center">
      <ForceGraph2D
        width={260}
        height={180}
        graphData={data}

        nodeLabel="id"
        nodeAutoColorBy="id"

        backgroundColor="#020617"
        linkColor={() => "#ef4444"}

        nodeRelSize={7}

        cooldownTicks={5000}

        onEngineStop={(engine) => engine.zoomToFit(300)}

        enableNodeDrag={false}
      />
    </div>
  )
}

export default CrimeNetwork
