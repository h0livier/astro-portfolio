<script is:inline>
import { Theme } from "@/types";
const choosedTheme = Object.freeze({ Light: Theme.Light, Default: Theme.Default });
try {
const saved = localStorage.getItem("theme");
const system = window.matchMedia("(prefers-color-scheme: dark)").matches ? choosedTheme.Default : choosedTheme.Light;
document.documentElement.setAttribute("data-theme", saved || system);
} catch {
document.documentElement.setAttribute("data-theme", choosedTheme.Default);
}
</script>
