import type { NavigateFunction } from "react-router-dom";
import { profileApi, readProfileExtras } from "@/lib/api";

export async function redirectAfterAuth(navigate: NavigateFunction) {
  try {
    const { data } = await profileApi.get();
    const demo = readProfileExtras(data, "demographics");
    if (demo.registrationCompleted) {
      navigate("/", { replace: true });
    } else {
      navigate("/register", { replace: true });
    }
  } catch {
    navigate("/register", { replace: true });
  }
}
