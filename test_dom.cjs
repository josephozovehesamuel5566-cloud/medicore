const jsdom = require("jsdom");
const { JSDOM } = jsdom;
JSDOM.fromURL("http://localhost:3000", { runScripts: "dangerously", resources: "usable" }).then(dom => {
  dom.window.addEventListener("error", (e) => {
    console.error("DOM ERROR:", e.message, e.error);
  });
  setTimeout(() => {
    console.log("Done");
  }, 5000);
}).catch(e => console.error("INIT ERROR:", e));
