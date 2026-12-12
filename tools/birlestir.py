# sablon.html + harita.json -> ../index.html
import pathlib
d = pathlib.Path(__file__).parent
s = (d / "sablon.html").read_text(encoding="utf-8")
m = (d / "harita.json").read_text(encoding="utf-8")
(d.parent / "index.html").write_text(s.replace("__MAPJSON__", m), encoding="utf-8")
