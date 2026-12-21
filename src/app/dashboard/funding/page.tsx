import { getFundingData } from "@/api/apiCallToBackend";
import CommunityFunding from "@/component/dashboardReleted/communityFinding";

const CommunityFundingPage = async () => {
  const data = await getFundingData();

  const fundingData = data.data;
  const totalFund = data.totalAmount[0].totalAmount;
  return (
    <CommunityFunding
      fundingData={fundingData}
      totalFund={totalFund}
    />
  );
};

export default CommunityFundingPage;