const ink = "#292837";
const teal = "#007467";
const plum = "#8531AC";
const orange = "#B14300";
const blue = "#164DC6";
const red = "#BA1750";
const rule = (scope, foreground, fontStyle = "") => ({
  scope,
  settings: { foreground, fontStyle },
});
export const catalogTheme = {
  name: "ferrocat-paper",
  type: "light",
  fg: ink,
  bg: "#FCFBF9",
  tokenColors: [
    rule("comment", "#606672", "italic"),
    rule("string", teal),
    rule("keyword", plum),
    rule("keyword.control.msgctxt.po", orange, "bold"),
    rule("keyword.control.msgid.po", blue, "bold"),
    rule("keyword.control.msgstr.po", plum, "bold"),
    rule("constant", blue),
    rule("entity.name", plum),
    rule("support.type.property-name.json", plum),
    rule("variable.parameter.icu-message", red, "bold"),
    rule("storage.type.icu-message", plum, "bold"),
    rule("constant.language.selector.icu-message", blue, "bold"),
    rule("constant.language.pound.icu-message", orange, "bold"),
    rule("punctuation.section.argument", orange),
    rule("constant.character.escape", orange),
  ],
};
