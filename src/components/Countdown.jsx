import { useEffect, useState } from "react";

function getNextSundayService() {
  const now = new Date();
  const target = new Date(now);
  const daysUntilSunday = (7 - now.getDay()) % 7;
  target.setDate(now.getDate() + daysUntilSunday);
  target.setHours(7, 30, 0, 0);
  if (target.getTime() <= now.getTime()) target.setDate(target.getDate() + 7);
  return target;
}

export default function Countdown() {
  const [left, setLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = getNextSundayService().getTime() - Date.now();
      setLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { value: left.d, label: "Days" },
    { value: left.h, label: "Hours" },
    { value: left.m, label: "Min" },
    { value: left.s, label: "Sec" },
  ];

  return (
    <div className="countdown" role="timer" aria-label="Countdown to next Sunday service">
      {units.map((u) => (
        <div className="countdown-unit" key={u.label}>
          <strong>{String(u.value).padStart(2, "0")}</strong>
          <span>{u.label}</span>
        </div>
      ))}
    </div>
  );
}
