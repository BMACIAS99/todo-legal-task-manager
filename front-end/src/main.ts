import { createApp } from "vue";
import { pinia } from "@/app/pinia";
import { router } from "@/app/router";
import App from "@/App.vue";
import "@/assets/main.css";
import { useToastStore } from "@/stores/toastStore";
import { registerHttpToastHandlers } from "@/utils/toast-bridge";

const app = createApp(App);
app.use(pinia);

const toastStore = useToastStore(pinia);
registerHttpToastHandlers({
  success: (message) => {
    toastStore.push({ type: "success", message });
  },
  error: (message) => {
    toastStore.push({ type: "error", message });
  },
});

app.use(router);
app.mount("#app");
