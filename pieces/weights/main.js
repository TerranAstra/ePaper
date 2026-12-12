// Piece: weights  v2026.1212.1430
// Jeff's scale: −20 … 0 … +20. ±10 = love/hate but won't pay or work. ±20 = kill or die for.
function meaning(n) {
  var a = Math.abs(n), dir = n > 0 ? "toward" : "against";
  if (a === 0) return "nothing either way";
  if (a < 10)  return "lean " + dir;
  if (a < 20)  return (n > 0 ? "love it" : "hate it") + " — not enough to pay or work";
  return "kill or die for";
}
function stored(n) { return Math.max(-7, Math.min(8, Math.round(n / 2.6))); }  // 4-bit −7…+8

var commands = [
  { name: "Meaning", hint: "a number −20 … 20", run: function (s) {
      var n = parseInt(s, 10);
      if (isNaN(n) || n < -20 || n > 20) return "Give a whole number from −20 to 20.";
      return n + " → " + meaning(n) + "\nstored (4-bit): " + stored(n);
  } }
];
