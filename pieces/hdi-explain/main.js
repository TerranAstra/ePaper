// Piece: hdi-explain  v2026.1212.1430
// Reads any GUID as HDI sees it: 8 blocks × 16 bits, first 4 bits = dimension, v8 check.
var DIMS = { 1: "1D — all here", 2: "2D — tabular / refers elsewhere", 3: "3D — notary + oversight", 4: "4D — subjective (why)" };

function explain(s) {
  var h = (s || "").replace(/[{}\-\s]/g, "").toLowerCase();
  if (!/^[0-9a-f]{32}$/.test(h)) return "Paste a GUID (32 hex digits, dashes OK).";
  var out = [];
  for (var i = 0; i < 8; i++) out.push("block " + i + ": " + h.substr(i * 4, 4));
  var dim = parseInt(h[0], 16);
  var ver = parseInt(h[12], 16);
  var variantOk = "89ab".indexOf(h[16]) >= 0;
  out.push("");
  out.push("dimension (first 4 bits): " + dim + (DIMS[dim] ? " = " + DIMS[dim] : " = not ours yet"));
  out.push("version: " + ver + (ver === 8 ? " ✓ custom (v8)" : " (not v8)"));
  out.push("variant: " + (variantOk ? "✓ standard" : "✗ non-standard"));
  return out.join("\n");
}

var commands = [ { name: "Explain", hint: "paste a GUID", run: explain } ];
