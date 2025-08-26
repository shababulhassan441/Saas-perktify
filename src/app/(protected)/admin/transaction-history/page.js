import CouponRewardsList from "@/components/admin/CouponRewardsList";
import LevelTierList from "@/components/admin/LevelTierList";
import LevelTierContainer from "@/components/admin/LevelTierList";
import TransactionHistory from "@/components/admin/TransactionHistory";
import UsersTable from "@/components/admin/UsersTable";
import { fetchAllTransactions } from "@/lib/data";
import { cookies } from "next/headers";

export default async function TiersManagementPage() {
  cookies();
  const transactions=await fetchAllTransactions()
      
  
  return (
    <>
<TransactionHistory transactions={transactions} />
    </>
  );
}
