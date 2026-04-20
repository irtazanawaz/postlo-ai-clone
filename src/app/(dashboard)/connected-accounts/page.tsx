import type { Metadata } from "next";
import ConnectedAccounts from "./ConnectedAccounts";

export const metadata: Metadata = {
  title: "Connected Accounts",
};

const ConnectedAccountsPage = () => {
  return <ConnectedAccounts />;
};

export default ConnectedAccountsPage;
