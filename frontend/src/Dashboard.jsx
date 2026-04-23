import { useEffect, useState } from 'react';
import { getStats } from './api';

export default function Dashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await getStats();
      setData(res.data);
    };

    load();
    const interval = setInterval(load, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h2>Wi-Fi Dashboard</h2>

      {data.map((d, i) => (
        <div key={i}>
          RSSI: {d.rssi} | Latency: {d.latency} | Clients: {d.clients}
        </div>
      ))}
    </div>
  );
}