// Shared card logic. A card is fully determined by (round id, card number),
// so the host can rebuild any player's card from its number alone.
var Bingo = (function () {
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // 25 cells; cell 12 (centre) is free = -1; others are song indexes.
  function makeCard(round, cardNo) {
    var r = rng(hash(round.id + "#" + cardNo));
    var idx = round.songs.map(function (_, i) { return i; });
    for (var i = idx.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1)); var x = idx[i]; idx[i] = idx[j]; idx[j] = x;
    }
    var cells = idx.slice(0, 24); cells.splice(12, 0, -1);
    return cells;
  }
  var LINES = (function () {
    var L = [], i, j, row, col;
    for (i = 0; i < 5; i++) { row = []; col = []; for (j = 0; j < 5; j++) { row.push(i * 5 + j); col.push(j * 5 + i); } L.push({ name: "row " + (i + 1), cells: row }); L.push({ name: "column " + (i + 1), cells: col }); }
    L.push({ name: "diagonal", cells: [0, 6, 12, 18, 24] });
    L.push({ name: "diagonal", cells: [4, 8, 12, 16, 20] });
    return L;
  })();
  // hit(cellPosition) -> true when that cell counts as marked.
  function wonLines(hit) {
    return LINES.filter(function (l) { return l.cells.every(hit); });
  }
  function label(round, s) {
    return round.mode === "screen" ? { main: s.s, sub: s.t } : { main: s.t, sub: s.a || "" };
  }
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function cardHtml(round, cardNo, cls) {
    var cells = makeCard(round, cardNo);
    return '<div class="grid">' + cells.map(function (si, pos) {
      var c = cls ? cls(pos, si) : "";
      if (si < 0) return '<div class="cell free ' + c + '" data-pos="' + pos + '"><i class="em">⭐</i><span class="cap"><b>FREE</b></span></div>';
      var s = round.songs[si], l = label(round, s);
      return '<div class="cell ' + (s.img ? "hasimg " : "") + c + '" data-pos="' + pos + '"' + (s.img ? ' style="background-image:url(&quot;' + esc(s.img) + '&quot;)"' : "") + ">" +
        (s.img ? "" : s.y ? '<i class="em yr ' + (s.lang || "") + '">' + s.y + "</i>" : '<i class="em">' + (s.e || "🎵") + "</i>") +
        '<span class="cap"><b>' + esc(l.main) + "</b><span>" + esc(l.sub) + "</span></span></div>";
    }).join("") + "</div>";
  }
  return { makeCard: makeCard, wonLines: wonLines, label: label, cardHtml: cardHtml, esc: esc };
})();
if (typeof module !== "undefined") module.exports = Bingo;
