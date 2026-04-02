import type { Metadata } from "next";
import ConnectedAccounts from "./ConnectedAccounts";

export const metadata: Metadata = {
  title: "Connected Accounts",
};

export default function ConnectedAccountsPage() {
  return <ConnectedAccounts />;
}
