import { useState, useEffect } from "react";

export function ResourceStats() {
    const [stats, setStats] = useState<Statistics | null>(null);
    const [staticData, setStaticData] = useState<StaticData | null>(null);

    useEffect(() => {
        window.electron.subscribeStatistics((currStats) => setStats(currStats));
        window.electron.getStaticData().then((data) => setStaticData(data));
    }, []);
    return (
        <>
        <div>
          <h2>Live Computer Stats: </h2>
          <ul>
            <li>
              CPU Usage: {stats ? `${(stats.cpuUsage * 100).toFixed(1)}%` : "—"}
            </li>
            <li>
              RAM Usage: {stats ? `${(stats.ramUsage * 100).toFixed(1)}%` : "—"}
            </li>
            <li>
              DISK Usage:{" "}
              {stats ? `${(stats.storageUsage * 100).toFixed(1)}%` : "—"}
            </li>
          </ul>
        </div>
        <div>
          <h2>Static Computer Stats: </h2>
          <ul>
            <li>CPU Model: {staticData?.cpuModel ?? "—"}</li>
            <li>Total Memory: {staticData ? `${staticData.totalMemoryGB} GB` : "—"}</li>
            <li>Total Storage: {staticData ? `${staticData.totalStorage} GB` : "—"}</li>
          </ul>
        </div>
        </>
    )
}