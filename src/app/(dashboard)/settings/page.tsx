import type { Metadata } from "next";
import Settings from "./Settings";

export const metadata: Metadata = {
  title: "Settings",
};

const SettingsPage = () => {
  return <Settings />;
};

export default SettingsPage;
