import { initBotId } from "botid/client/core";

initBotId({
  protect: [
    {
      path: "/api/get-token",
      method: "GET",
    },
  ],
});
