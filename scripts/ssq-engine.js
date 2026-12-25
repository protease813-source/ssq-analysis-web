"use strict";

function analyze(history, range = 0) {
  if (!Array.isArray(history) || !history.length)
    throw new Error("Invalid history");
  if (!Number.isInteger(range) || range < 0)
    throw new Error("Invalid range");

  const sorted = [...history].sort(
    (a,b) => String(a.issue).localeCompare(String(b.issue))
  );
  const rows = range ? sorted.slice(-range) : sorted;

  function stats(max, key) {
    return Array.from({length:max}, (_,i) => {
      const number = i + 1;
      let count = 0;
      let last = -1;
      rows.forEach((row,index) => {
        const hit = key === "red"
          ? row.red.includes(number)
          : row.blue === number;
        if (hit) {
          count++;
          last = index;
        }
      });
      return {
        number,
        count,
        frequency: count / rows.length,
        omission: rows.length - 1 - last
      };
    });
  }

  return {
    periods: rows.length,
    red: stats(33,"red"),
    blue: stats(16,"blue")
  };
}

const SSQEngine = {analyze};

if (typeof module !== "undefined")
  module.exports = SSQEngine;
if (typeof window !== "undefined")
  window.SSQEngine = SSQEngine;
