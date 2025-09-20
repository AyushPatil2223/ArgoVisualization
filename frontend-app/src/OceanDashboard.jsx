import React, { useState } from "react";
import Plot from "react-plotly.js";

export default function OceanDashboard() {
  const [data, setData] = useState(null);
  const [selectedGraph, setSelectedGraph] = useState("");

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://127.0.0.1:8000/upload?depth_index=0", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();

      setData({
        pressure: json.pressure || [],
        temperature: json.temperature || [],
        salinity: json.salinity || [],
      });
      setSelectedGraph("");
    } catch (error) {
      console.error("Upload error:", error);
    }
  };

  return (
    <div className="flex flex-col items-center w-full p-4">
      {/* File Upload */}
      <input
        type="file"
        accept=".nc"
        onChange={handleUpload}
        className="mb-6 p-3 rounded text-black w-full max-w-xs shadow-lg"
      />

      {/* Graph Selection Buttons */}
      {data && !selectedGraph && (
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {[
            "3D Profile",
            "Temp vs Depth",
            "Salinity vs Depth",
            "Pressure vs Depth",
            "Temp vs Salinity",
            "Temp vs Pressure",
            "Salinity vs Pressure",
          ].map((graph) => (
            <button
              key={graph}
              onClick={() =>
                setSelectedGraph(
                  graph === "3D Profile"
                    ? "3D"
                    : graph === "Temp vs Depth"
                    ? "TempDepth"
                    : graph === "Salinity vs Depth"
                    ? "SalDepth"
                    : graph === "Pressure vs Depth"
                    ? "PressureDepth"
                    : graph === "Temp vs Salinity"
                    ? "TempSal"
                    : graph === "Temp vs Pressure"
                    ? "TempPress"
                    : "SalPress"
                )
              }
              className="bg-gradient-to-r from-blue-500 to-teal-400 hover:from-teal-400 hover:to-blue-500 transition-colors px-6 py-3 rounded-xl shadow-lg font-semibold text-lg"
            >
              {graph}
            </button>
          ))}
        </div>
      )}

      {/* Back Button */}
      {selectedGraph && (
        <button
          onClick={() => setSelectedGraph("")}
          className="mb-6 px-5 py-2 bg-gray-700 hover:bg-gray-600 rounded-full shadow-md transition-colors"
        >
          ← Back to Dashboard
        </button>
      )}

      {/* Graph Display */}
      {selectedGraph && data && (
        <div className="flex justify-center w-full">
          <div className="bg-black bg-opacity-50 p-6 rounded-xl shadow-xl w-full max-w-3xl">

            {/* 3D Ocean Profile */}
            {selectedGraph === "3D" && (
              <Plot
                data={[
                  {
                    x: data.temperature.flat(),
                    y: data.salinity.flat(),
                    z: data.pressure.flat(),
                    type: "scatter3d",
                    mode: "markers+lines",
                    marker: {
                      size: 4,
                      color: data.temperature.flat(),
                      colorscale: "Viridis",
                      colorbar: { title: "Temp (°C)" },
                    },
                    line: { width: 2, color: "white" },
                    name: "3D Profile",
                    hovertemplate:
                      "Temp: %{x}°C<br>Sal: %{y} PSU<br>Pressure: %{z} dbar<extra></extra>",
                  },
                ]}
                layout={{
                  title: { text: "3D Ocean Profile", font: { size: 20, color: "white" } },
                  scene: {
                    xaxis: { title: { text: "Temperature (°C)", font: { color: "white", size: 14 } } },
                    yaxis: { title: { text: "Salinity (PSU)", font: { color: "white", size: 14 } } },
                    zaxis: { title: { text: "Pressure (dbar)", font: { color: "white", size: 14 } }, autorange: "reversed" },
                  },
                  paper_bgcolor: "rgba(0,0,0,0)",
                  plot_bgcolor: "rgba(0,0,0,0)",
                  font: { color: "white" },
                  height: 500,
                }}
                style={{ width: "100%" }}
              />
            )}

            {/* Temp vs Depth */}
            {selectedGraph === "TempDepth" && (
              <Plot
                data={[{
                  x: data.temperature.flat(),
                  y: data.pressure.flat(),
                  type: "scatter",
                  mode: "lines+markers",
                  line: { color: "red", width: 3 },
                  marker: { size: 5 },
                  hovertemplate: "Temp: %{x}°C<br>Depth: %{y} dbar<extra></extra>",
                }]}
                layout={{
                  title: { text: "Temperature vs Depth", font: { size: 20, color: "white" } },
                  xaxis: { title: { text: "Temperature (°C)", font: { size: 14, color: "white" } } },
                  yaxis: { title: { text: "Depth (dbar)", font: { size: 14, color: "white" } }, autorange: "reversed" },
                  paper_bgcolor: "rgba(0,0,0,0)",
                  plot_bgcolor: "rgba(0,0,0,0)",
                  font: { color: "white" },
                  height: 400,
                }}
                style={{ width: "100%" }}
              />
            )}

            {/* Salinity vs Depth */}
            {selectedGraph === "SalDepth" && (
              <Plot
                data={[{
                  x: data.salinity.flat(),
                  y: data.pressure.flat(),
                  type: "scatter",
                  mode: "lines+markers",
                  line: { color: "blue", width: 3 },
                  marker: { size: 5 },
                  hovertemplate: "Sal: %{x} PSU<br>Depth: %{y} dbar<extra></extra>",
                }]}
                layout={{
                  title: { text: "Salinity vs Depth", font: { size: 20, color: "white" } },
                  xaxis: { title: { text: "Salinity (PSU)", font: { size: 14, color: "white" } } },
                  yaxis: { title: { text: "Depth (dbar)", font: { size: 14, color: "white" } }, autorange: "reversed" },
                  paper_bgcolor: "rgba(0,0,0,0)",
                  plot_bgcolor: "rgba(0,0,0,0)",
                  font: { color: "white" },
                  height: 400,
                }}
                style={{ width: "100%" }}
              />
            )}

            {/* Pressure vs Depth */}
            {selectedGraph === "PressureDepth" && (
              <Plot
                data={[{
                  x: data.pressure.flat(),
                  y: data.pressure.flat().map((_, i) => i),
                  type: "scatter",
                  mode: "lines+markers",
                  line: { color: "green", width: 3 },
                  marker: { size: 5 },
                  hovertemplate: "Pressure: %{x} dbar<br>Depth Index: %{y}<extra></extra>",
                }]}
                layout={{
                  title: { text: "Pressure vs Depth", font: { size: 20, color: "white" } },
                  xaxis: { title: { text: "Pressure (dbar)", font: { size: 14, color: "white" } } },
                  yaxis: { title: { text: "Depth Index", font: { size: 14, color: "white" } }, autorange: "reversed" },
                  paper_bgcolor: "rgba(0,0,0,0)",
                  plot_bgcolor: "rgba(0,0,0,0)",
                  font: { color: "white" },
                  height: 400,
                }}
                style={{ width: "100%" }}
              />
            )}

            {/* Temp vs Salinity */}
            {selectedGraph === "TempSal" && (
              <Plot
                data={[{
                  x: data.temperature.flat(),
                  y: data.salinity.flat(),
                  type: "scatter",
                  mode: "lines+markers",
                  line: { color: "orange", width: 3 },
                  marker: { size: 5 },
                  hovertemplate: "Temp: %{x}°C<br>Salinity: %{y} PSU<extra></extra>",
                }]}
                layout={{
                  title: { text: "Temperature vs Salinity", font: { size: 20, color: "white" } },
                  xaxis: { title: { text: "Temperature (°C)", font: { size: 14, color: "white" } } },
                  yaxis: { title: { text: "Salinity (PSU)", font: { size: 14, color: "white" } } },
                  paper_bgcolor: "rgba(0,0,0,0)",
                  plot_bgcolor: "rgba(0,0,0,0)",
                  font: { color: "white" },
                  height: 400,
                }}
                style={{ width: "100%" }}
              />
            )}

            {/* Temp vs Pressure */}
            {selectedGraph === "TempPress" && (
              <Plot
                data={[{
                  x: data.temperature.flat(),
                  y: data.pressure.flat(),
                  type: "scatter",
                  mode: "lines+markers",
                  line: { color: "pink", width: 3 },
                  marker: { size: 5 },
                  hovertemplate: "Temp: %{x}°C<br>Pressure: %{y} dbar<extra></extra>",
                }]}
                layout={{
                  title: { text: "Temperature vs Pressure", font: { size: 20, color: "white" } },
                  xaxis: { title: { text: "Temperature (°C)", font: { size: 14, color: "white" } } },
                  yaxis: { title: { text: "Pressure (dbar)", font: { size: 14, color: "white" } }, autorange: "reversed" },
                  paper_bgcolor: "rgba(0,0,0,0)",
                  plot_bgcolor: "rgba(0,0,0,0)",
                  font: { color: "white" },
                  height: 400,
                }}
                style={{ width: "100%" }}
              />
            )}

            {/* Salinity vs Pressure */}
            {selectedGraph === "SalPress" && (
              <Plot
                data={[{
                  x: data.salinity.flat(),
                  y: data.pressure.flat(),
                  type: "scatter",
                  mode: "lines+markers",
                  line: { color: "purple", width: 3 },
                  marker: { size: 5 },
                  hovertemplate: "Sal: %{x} PSU<br>Pressure: %{y} dbar<extra></extra>",
                }]}
                layout={{
                  title: { text: "Salinity vs Pressure", font: { size: 20, color: "white" } },
                  xaxis: { title: { text: "Salinity (PSU)", font: { size: 14, color: "white" } } },
                  yaxis: { title: { text: "Pressure (dbar)", font: { size: 14, color: "white" } }, autorange: "reversed" },
                  paper_bgcolor: "rgba(0,0,0,0)",
                  plot_bgcolor: "rgba(0,0,0,0)",
                  font: { color: "white" },
                  height: 400,
                }}
                style={{ width: "100%" }}
              />
            )}

          </div>
        </div>
      )}

      {!selectedGraph && data && (
        <p className="mt-4 text-lg text-center">📊 Select a graph to display</p>
      )}
    </div>
  );
}
