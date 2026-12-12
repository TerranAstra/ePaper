// Piece: hello  v2026.1212.1430
// Proves the pipe: repo → phone, no rebuild.
var commands = [
  { name: "Echo",     hint: "type anything", run: function (s) { return "frank heard: " + s; } },
  { name: "Stardate", hint: null,            run: function () { return "Stardate " + host.stardate(); } }
];
