# sablon.html + harita.json -> ../index.html
import pathlib, json
d = pathlib.Path(__file__).parent
s = (d / "sablon.html").read_text(encoding="utf-8")
m = (d / "harita.json").read_text(encoding="utf-8")
s = s.replace("//__SALON__", (d / "salon.js").read_text(encoding="utf-8"))
s = s.replace("//__I18N__", (d / "i18n_en.js").read_text(encoding="utf-8"))
(d.parent / "index.html").write_text(s.replace("__MAPJSON__", "JSON.parse(" + json.dumps(m, ensure_ascii=False).replace("</", "<\\/") + ")"), encoding="utf-8")
