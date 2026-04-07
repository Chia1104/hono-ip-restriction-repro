import { Hono } from "hono";
import { ipRestriction } from "hono/ip-restriction";

const app = new Hono();

app.use(
  ipRestriction(() => "anonymous", {
    denyList: ["192.168.1.1"],
  })
);

app.get("/", (c) => c.text("Hello"));

export default app;